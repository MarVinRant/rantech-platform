import { createClient } from "npm:@supabase/supabase-js@2.111.0";
import { calculateDiagnostic } from "../_shared/diagnostic/growth-engine.ts";
import { diagnosticQuestions } from "../_shared/diagnostic/questions.ts";
import type {
  DiagnosticAnswers,
  DiagnosticResult
} from "../_shared/diagnostic/types.ts";

const responseJson = (body: unknown, status: number, origin: string) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "referrer-policy": "no-referrer",
      "access-control-allow-origin": origin,
      "access-control-allow-headers":
        "authorization, apikey, content-type, x-client-info, x-idempotency-key",
      "access-control-allow-methods": "POST, OPTIONS",
      vary: "Origin"
    }
  });

const originFor = (request: Request) => {
  const origin = request.headers.get("origin") || "";
  const allowed = (Deno.env.get("ALLOWED_ORIGINS") || "http://localhost:5173")
    .split(",")
    .map((item) => item.trim());
  return allowed.includes(origin) ? origin : "";
};

type SubmissionPayload = {
  lead?: {
    name?: string;
    company?: string;
    email?: string;
    phone?: string;
    consent?: boolean;
    website?: string;
  };
  answers?: DiagnosticAnswers;
  idempotencyKey?: string;
  startedAt?: string;
  turnstileToken?: string;
  result?: DiagnosticResult;
  attribution?: Record<string, unknown>;
};

const MAX_BODY_BYTES = 32_768;
const isBoundedString = (value: unknown, minimum: number, maximum: number) =>
  typeof value === "string" &&
  value.trim().length >= minimum &&
  value.trim().length <= maximum;

const validAttribution = (attribution: SubmissionPayload["attribution"]) => {
  if (!attribution || typeof attribution !== "object") return false;
  const values = [attribution.source, attribution.landingPath, attribution.referrer];
  const utm = attribution.utm;
  if (utm !== undefined && (typeof utm !== "object" || utm === null)) return false;
  if (typeof utm === "object" && utm !== null) values.push(...Object.values(utm));
  return values.every(
    (value) => value === undefined || (typeof value === "string" && value.length <= 500)
  );
};

const validPayload = (payload: SubmissionPayload) => {
  const lead = payload.lead;
  const answers = payload.answers;
  const expectedQuestionIds = new Set(diagnosticQuestions.map(({ id }) => id));
  const suppliedQuestionIds = answers ? Object.keys(answers) : [];
  const validAnswers = diagnosticQuestions.every((question) => {
    const selected = answers?.[question.id];
    if (!Array.isArray(selected) || selected.length === 0) return false;
    if (!question.multiple && selected.length !== 1) return false;
    if (question.maxSelections && selected.length > question.maxSelections)
      return false;
    const allowed = new Set(question.options.map((option) => option.value));
    if (!selected.every((value) => allowed.has(value))) return false;
    const exclusive = question.options.find(
      (option) => option.exclusive && selected.includes(option.value)
    );
    return !exclusive || selected.length === 1;
  });
  return Boolean(
    isBoundedString(lead?.name, 2, 120) &&
    isBoundedString(lead?.company, 2, 160) &&
    isBoundedString(String(lead?.phone || "").replace(/\D/g, ""), 10, 20) &&
    lead?.consent === true &&
    !lead?.website &&
    (!lead?.email ||
      (lead.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))) &&
    payload.idempotencyKey &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      payload.idempotencyKey
    ) &&
    payload.startedAt &&
    suppliedQuestionIds.length === expectedQuestionIds.size &&
    suppliedQuestionIds.every((id) => expectedQuestionIds.has(id)) &&
    validAttribution(payload.attribution) &&
    validAnswers
  );
};

export default {
  async fetch(request: Request): Promise<Response> {
    const origin = originFor(request);
    if (request.method === "OPTIONS") {
      return origin
        ? responseJson({}, 200, origin)
        : responseJson({ error: "Origin not allowed" }, 403, "null");
    }
    if (!origin) return responseJson({ error: "Origin not allowed" }, 403, "null");
    if (request.method !== "POST")
      return responseJson({ error: "Method not allowed" }, 405, origin);
    if (
      !request.headers.get("content-type")?.toLowerCase().startsWith("application/json")
    ) {
      return responseJson({ error: "Content type not supported" }, 415, origin);
    }

    const declaredSize = Number(request.headers.get("content-length") || 0);
    if (declaredSize > MAX_BODY_BYTES) {
      return responseJson({ error: "Request too large" }, 413, origin);
    }

    try {
      const rawBody = await request.text();
      if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
        return responseJson({ error: "Request too large" }, 413, origin);
      }
      const parsed: unknown = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return responseJson({ error: "Dados inválidos ou incompletos." }, 422, origin);
      }
      const payload = parsed as SubmissionPayload;
      if (!validPayload(payload)) {
        return responseJson({ error: "Dados inválidos ou incompletos." }, 422, origin);
      }
      const elapsed = Date.now() - Date.parse(payload.startedAt!);
      if (!Number.isFinite(elapsed) || elapsed < 2500 || elapsed > 86_400_000) {
        return responseJson({ error: "Envio rápido demais." }, 422, origin);
      }

      const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY");
      if (!turnstileSecret) {
        console.error("submit-diagnostic: TURNSTILE_SECRET_KEY is not configured");
        return responseJson(
          { error: "Proteção de segurança indisponível." },
          503,
          origin
        );
      }
      {
        const expectedHostname = Deno.env.get("TURNSTILE_EXPECTED_HOSTNAME") || "";
        const remoteIp =
          request.headers.get("cf-connecting-ip") ||
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          "";
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        let verification: { success?: boolean; action?: string; hostname?: string };
        try {
          verification = (await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
              method: "POST",
              headers: { "content-type": "application/x-www-form-urlencoded" },
              body: new URLSearchParams({
                secret: turnstileSecret,
                response: payload.turnstileToken || "",
                ...(remoteIp ? { remoteip: remoteIp } : {})
              }),
              signal: controller.signal
            }
          ).then((response) => response.json())) as typeof verification;
        } finally {
          clearTimeout(timeout);
        }
        if (
          !verification.success ||
          verification.action !== "diagnostic_submit" ||
          (expectedHostname && verification.hostname !== expectedHostname)
        ) {
          return responseJson(
            { error: "Verificação de segurança inválida." },
            403,
            origin
          );
        }
      }

      const ip =
        request.headers.get("cf-connecting-ip") ||
        request.headers.get("x-forwarded-for") ||
        "unknown";
      const salt = Deno.env.get("RATE_LIMIT_SALT");
      const supabaseUrl = Deno.env.get("SUPABASE_URL");
      const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
      if (!salt || !supabaseUrl || !serviceRoleKey) {
        console.error("submit-diagnostic: required server secrets are not configured");
        return responseJson(
          { error: "Proteção de segurança indisponível." },
          503,
          origin
        );
      }
      const bytes = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(`${salt}:${ip}`)
      );
      const fingerprint = Array.from(new Uint8Array(bytes))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");

      const supabase = createClient(supabaseUrl, serviceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
      const { data: allowed, error: rateError } = await supabase.rpc(
        "check_submission_rate_limit",
        { p_fingerprint: fingerprint, p_limit: 5, p_window_minutes: 60 }
      );
      if (rateError) throw rateError;
      if (!allowed) {
        return responseJson(
          { error: "Muitas tentativas. Aguarde antes de tentar novamente." },
          429,
          origin
        );
      }

      payload.result = calculateDiagnostic(payload.answers!);
      const { data, error } = await supabase
        .rpc("submit_diagnostic", { p_payload: payload })
        .single();
      if (error) throw error;
      return responseJson({ shortCode: data.short_code }, 201, origin);
    } catch (error) {
      console.error("submit-diagnostic", error);
      return responseJson({ error: "Não foi possível concluir o envio." }, 500, origin);
    }
  }
};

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

const validPayload = (payload: SubmissionPayload) => {
  const lead = payload.lead;
  const answers = payload.answers;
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
    lead?.name?.trim().length >= 2 &&
    lead?.company?.trim().length >= 2 &&
    String(lead?.phone || "").replace(/\D/g, "").length >= 10 &&
    lead?.consent === true &&
    !lead?.website &&
    (!lead?.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) &&
    payload.idempotencyKey &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      payload.idempotencyKey
    ) &&
    payload.startedAt &&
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

    try {
      const payload = (await request.json()) as SubmissionPayload;
      if (!validPayload(payload)) {
        return responseJson({ error: "Dados inválidos ou incompletos." }, 422, origin);
      }
      const elapsed = Date.now() - Date.parse(payload.startedAt!);
      if (!Number.isFinite(elapsed) || elapsed < 2500) {
        return responseJson({ error: "Envio rápido demais." }, 422, origin);
      }

      const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY");
      if (!turnstileSecret) {
        console.error("submit-diagnostic: TURNSTILE_SECRET_KEY is not configured");
        return responseJson({ error: "Proteção de segurança indisponível." }, 503, origin);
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
      const salt = Deno.env.get("RATE_LIMIT_SALT") || "local-development";
      const bytes = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(`${salt}:${ip}`)
      );
      const fingerprint = Array.from(new Uint8Array(bytes))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");

      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
        { auth: { persistSession: false, autoRefreshToken: false } }
      );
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
      return responseJson(
        { leadId: data.lead_id, shortCode: data.short_code },
        201,
        origin
      );
    } catch (error) {
      console.error("submit-diagnostic", error);
      return responseJson({ error: "Não foi possível concluir o envio." }, 500, origin);
    }
  }
};

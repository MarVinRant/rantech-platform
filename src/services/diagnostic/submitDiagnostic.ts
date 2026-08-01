import type {
  DiagnosticAnswers,
  DiagnosticLead,
  DiagnosticResult
} from "@growth/types.ts";
import { getSupabaseClient } from "@/services/supabase/client";

export type DiagnosticSubmission = {
  lead: DiagnosticLead;
  answers: DiagnosticAnswers;
  result: DiagnosticResult;
  turnstileToken?: string;
  idempotencyKey: string;
  startedAt: string;
  attribution: {
    source: string;
    landingPath: string;
    referrer?: string;
    utm?: Record<string, string>;
  };
};

export type DiagnosticReceipt = { leadId: string; shortCode: string };

export async function submitDiagnostic(
  submission: DiagnosticSubmission
): Promise<DiagnosticReceipt> {
  const { data, error } = await getSupabaseClient().functions.invoke<DiagnosticReceipt>(
    "submit-diagnostic",
    {
      body: submission,
      headers: { "x-idempotency-key": submission.idempotencyKey }
    }
  );
  if (error) throw new Error(error.message || "Não foi possível salvar o diagnóstico.");
  if (!data?.leadId || !data.shortCode)
    throw new Error("O servidor não confirmou o salvamento.");
  return data;
}

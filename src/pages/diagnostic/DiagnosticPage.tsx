import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  RotateCcw
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Turnstile } from "@/components/security/Turnstile";
import { Badge, Button, Card, Input } from "@/components/ui";
import { appRoutes } from "@/config/routes";
import {
  bandLabels,
  calculateDiagnostic,
  emptyDiagnosticAnswers,
  pillarLabels
} from "@growth/growth-engine.ts";
import { diagnosticQuestions } from "@growth/questions.ts";
import type {
  DiagnosticAnswers,
  DiagnosticLead,
  DiagnosticResult
} from "@growth/types.ts";
import { cn } from "@/lib/cn";
import { navigate } from "@/lib/router";
import {
  submitDiagnostic,
  type DiagnosticReceipt
} from "@/services/diagnostic/submitDiagnostic";
import { trackEvent } from "@/services/analytics/trackEvent";
import { createWhatsappUrl } from "@/services/whatsapp/createWhatsappUrl";

type Phase = "questions" | "lead" | "result";
const objectiveLabel = (answers: DiagnosticAnswers) =>
  diagnosticQuestions
    .find((item) => item.id === "objective")
    ?.options.find((item) => item.value === answers.objective[0])?.label ||
  "crescer com mais clareza";

export function DiagnosticPage() {
  const [phase, setPhase] = useState<Phase>("questions");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswers>(emptyDiagnosticAnswers);
  const [lead, setLead] = useState<DiagnosticLead>({
    name: "",
    company: "",
    email: "",
    phone: "",
    consent: false,
    website: ""
  });
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [receipt, setReceipt] = useState<DiagnosticReceipt | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";
  const startedAt = useRef(new Date().toISOString());
  const idempotencyKey = useRef(crypto.randomUUID());
  const question = diagnosticQuestions[index];
  const selected = answers[question.id];
  const progress =
    phase === "lead" ? 100 : ((index + 1) / diagnosticQuestions.length) * 88;

  useEffect(() => {
    trackEvent("diagnostic_start", { version: "1.0.0" });
  }, []);

  const toggle = (value: string, exclusive = false) => {
    setAnswers((current) => {
      const previous = current[question.id];
      let next: string[];
      if (!question.multiple) next = [value];
      else if (exclusive) next = previous.includes(value) ? [] : [value];
      else {
        const withoutExclusive = previous.filter(
          (candidate) =>
            !question.options.find((option) => option.value === candidate)?.exclusive
        );
        next = withoutExclusive.includes(value)
          ? withoutExclusive.filter((candidate) => candidate !== value)
          : [...withoutExclusive, value];
        if (question.maxSelections && next.length > question.maxSelections)
          return current;
      }
      return { ...current, [question.id]: next };
    });
  };

  const next = () => {
    if (!selected.length) return;
    trackEvent("diagnostic_step_complete", { step: index + 1, question: question.id });
    if (index < diagnosticQuestions.length - 1) setIndex((value) => value + 1);
    else setPhase("lead");
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!lead.consent || lead.website) return;
    setSubmitting(true);
    setError("");
    const calculated = calculateDiagnostic(answers);
    setResult(calculated);
    const params = new URLSearchParams(window.location.search);
    try {
      const saved = await submitDiagnostic({
        lead,
        answers,
        result: calculated,
        turnstileToken: turnstileToken || undefined,
        idempotencyKey: idempotencyKey.current,
        startedAt: startedAt.current,
        attribution: {
          source: params.get("utm_source") || "diagnostic",
          landingPath: window.location.pathname,
          referrer: document.referrer || undefined,
          utm: {
            source: params.get("utm_source") || "",
            medium: params.get("utm_medium") || "",
            campaign: params.get("utm_campaign") || "",
            content: params.get("utm_content") || ""
          }
        }
      });
      setReceipt(saved);
      trackEvent("lead_saved", { short_code: saved.shortCode });
      trackEvent("diagnostic_complete", {
        score: calculated.overallScore,
        saved: true
      });
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Não foi possível salvar."
      );
      trackEvent("diagnostic_complete", {
        score: calculated.overallScore,
        saved: false
      });
    } finally {
      setSubmitting(false);
      setPhase("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const whatsappUrl = useMemo(() => {
    if (!result) return "#";
    const recommendation =
      result.recommendations[0]?.title || "um plano de crescimento digital";
    const code = receipt?.shortCode || "não gerado";
    return createWhatsappUrl(
      `Olá! Concluí o Diagnóstico de Crescimento RanTech. Minha prioridade é ${objectiveLabel(answers)}. A recomendação foi ${recommendation}. Gostaria de conversar sobre os próximos passos. Código: ${code}.`
    );
  }, [answers, receipt, result]);

  if (phase === "result" && result) {
    const inHours = new Date().getHours() >= 7 && new Date().getHours() < 17;
    return (
      <PageLayout className="max-w-5xl">
        <Badge variant="premium">Diagnóstico concluído</Badge>
        <div className="mt-4 grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <Card className="text-center">
            <p className="text-sm font-semibold text-muted-foreground">
              Seu score de crescimento
            </p>
            <p className="mt-3 text-6xl font-bold text-brand">{result.overallScore}</p>
            <p className="mt-2 text-lg font-semibold">{bandLabels[result.band]}</p>
            {receipt && (
              <p className="mt-4 text-sm text-muted-foreground">
                Código do diagnóstico:{" "}
                <strong className="text-foreground">{receipt.shortCode}</strong>
              </p>
            )}
          </Card>
          <div className="grid gap-4">
            <Card>
              <h1 className="text-2xl font-bold">Seu próximo passo recomendado</h1>
              <h2 className="mt-4 text-xl font-semibold text-brand">
                {result.recommendations[0]?.title}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {result.recommendations[0]?.justification}
              </p>
              <p className="mt-3 font-medium">{result.recommendations[0]?.benefit}</p>
            </Card>
            <Card>
              <h2 className="font-semibold">Visão por pilar</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {Object.entries(result.pillarScores).map(([pillar, score]) => (
                  <div key={pillar}>
                    <div className="flex justify-between text-sm">
                      <span>{pillarLabels[pillar as keyof typeof pillarLabels]}</span>
                      <strong>{score}</strong>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-brand"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
        {error && (
          <Card className="mt-6 border-warning bg-warning/10">
            <p className="font-semibold">
              O resultado foi calculado, mas ainda não foi salvo.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {error} Você pode tentar novamente ou seguir pelo WhatsApp sabendo que não
              haverá código vinculado no banco.
            </p>
          </Card>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          {receipt ? (
            <Button
              variant="whatsapp"
              size="lg"
              onClick={() => {
                trackEvent("whatsapp_click", { saved: true });
                window.open(whatsappUrl, "_blank", "noopener,noreferrer");
              }}
            >
              <MessageCircle className="size-5" />
              Falar com a RanTech
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={() => {
                setPhase("lead");
                setError("");
                setTurnstileToken("");
              }}
            >
              Tentar salvar novamente
            </Button>
          )}
          {!receipt && error && (
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                trackEvent("whatsapp_click", { saved: false });
                window.open(whatsappUrl, "_blank", "noopener,noreferrer");
              }}
            >
              Continuar pelo WhatsApp mesmo assim
            </Button>
          )}
          <Button variant="ghost" onClick={() => window.location.reload()}>
            <RotateCcw className="size-4" />
            Refazer
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          {inHours
            ? "Estamos no horário principal de atendimento (7h às 17h)."
            : "Nosso horário principal é das 7h às 17h. Se estivermos disponíveis, podemos responder antes; caso contrário, retornaremos no próximo período de atendimento."}
        </p>
      </PageLayout>
    );
  }

  return (
    <PageLayout className="max-w-4xl">
      <Badge variant="recommended">Diagnóstico gratuito</Badge>
      <h1 className="mt-4 text-3xl font-bold md:text-5xl">
        Descubra o próximo passo digital do seu negócio.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Responda 7 perguntas. Em poucos minutos você recebe um score por pilar e uma
        recomendação prática.
      </p>
      <div className="mt-8 h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-brand transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      {phase === "questions" ? (
        <Card className="mt-6" padding="lg">
          <p className="text-sm font-semibold text-brand">
            Pergunta {index + 1} de {diagnosticQuestions.length}
          </p>
          <h2 className="mt-2 text-2xl font-bold">{question.title}</h2>
          {question.description && (
            <p className="mt-2 text-muted-foreground">{question.description}</p>
          )}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {question.options.map((option) => {
              const active = selected.includes(option.value);
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggle(option.value, option.exclusive)}
                  className={cn(
                    "flex min-h-14 items-center justify-between rounded-lg border p-4 text-left text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-brand bg-brand/10 text-foreground"
                      : "border-border bg-surface hover:border-brand/60"
                  )}
                >
                  <span>{option.label}</span>
                  {active && <CheckCircle2 className="size-5 text-brand" />}
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex justify-between">
            <Button
              variant="ghost"
              disabled={index === 0}
              onClick={() => setIndex((value) => value - 1)}
            >
              <ArrowLeft className="size-4" />
              Voltar
            </Button>
            <Button disabled={!selected.length} onClick={next}>
              Continuar
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="mt-6" padding="lg">
          <h2 className="text-2xl font-bold">Para onde enviamos seu resultado?</h2>
          <p className="mt-2 text-muted-foreground">
            Esses dados também permitem que a RanTech identifique seu diagnóstico caso
            você decida conversar.
          </p>
          <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <Input
              required
              label="Nome"
              autoComplete="name"
              value={lead.name}
              onChange={(event) =>
                setLead((current) => ({ ...current, name: event.target.value }))
              }
            />
            <Input
              required
              label="Empresa"
              autoComplete="organization"
              value={lead.company}
              onChange={(event) =>
                setLead((current) => ({ ...current, company: event.target.value }))
              }
            />
            <Input
              required
              label="WhatsApp"
              type="tel"
              autoComplete="tel"
              value={lead.phone}
              onChange={(event) =>
                setLead((current) => ({ ...current, phone: event.target.value }))
              }
            />
            <Input
              label="E-mail (opcional)"
              type="email"
              autoComplete="email"
              value={lead.email}
              onChange={(event) =>
                setLead((current) => ({ ...current, email: event.target.value }))
              }
            />
            <input
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              name="website"
              value={lead.website}
              onChange={(event) =>
                setLead((current) => ({ ...current, website: event.target.value }))
              }
            />
            <label className="flex gap-3 text-sm text-muted-foreground sm:col-span-2">
              <input
                required
                type="checkbox"
                checked={lead.consent}
                onChange={(event) =>
                  setLead((current) => ({ ...current, consent: event.target.checked }))
                }
                className="mt-1 size-4 accent-[hsl(var(--brand))]"
              />
              <span>
                Concordo com o uso dos meus dados para gerar o diagnóstico e permitir o
                contato da RanTech, conforme a{" "}
                <a
                  href={appRoutes.privacy}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(appRoutes.privacy);
                  }}
                  className="text-brand underline"
                >
                  Política de Privacidade
                </a>
                .
              </span>
            </label>
            {turnstileSiteKey && (
              <div className="sm:col-span-2">
                <Turnstile siteKey={turnstileSiteKey} onToken={setTurnstileToken} />
              </div>
            )}
            <div className="flex flex-wrap justify-between gap-3 sm:col-span-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setPhase("questions");
                  setIndex(diagnosticQuestions.length - 1);
                }}
              >
                <ArrowLeft className="size-4" />
                Voltar
              </Button>
              <Button
                type="submit"
                loading={submitting}
                disabled={!lead.consent || Boolean(turnstileSiteKey && !turnstileToken)}
              >
                {submitting ? "Salvando com segurança" : "Gerar meu diagnóstico"}
              </Button>
            </div>
          </form>
        </Card>
      )}
    </PageLayout>
  );
}

import { describe, expect, it } from "vitest";
import { calculateDiagnostic, emptyDiagnosticAnswers } from "@growth/growth-engine.ts";

const withAnswers = (
  overrides: Partial<ReturnType<typeof emptyDiagnosticAnswers>>
) => ({
  ...emptyDiagnosticAnswers(),
  ...overrides
});

describe("Growth Engine", () => {
  it("produces deterministic results", () => {
    const answers = withAnswers({ presence: ["organized"], moment: ["scaling"] });
    expect(calculateDiagnostic(answers)).toEqual(calculateDiagnostic(answers));
  });
  it("classifies a mature operation above an initial operation", () => {
    const mature = calculateDiagnostic(
      withAnswers({
        discovery: ["website", "google", "maps"],
        presence: ["organized"],
        contact: ["fast"],
        time_drains: ["none"],
        moment: ["scaling"]
      })
    );
    const initial = calculateDiagnostic(
      withAnswers({
        discovery: ["unknown"],
        presence: ["no_site"],
        contact: ["unanswered"],
        time_drains: ["questions", "scheduling", "data"],
        moment: ["starting"]
      })
    );
    expect(mature.overallScore).toBeGreaterThan(initial.overallScore);
  });
  it("recommends an institutional site when trust and presence are weak", () => {
    const result = calculateDiagnostic(
      withAnswers({
        objective: ["credibility"],
        presence: ["no_site"],
        moment: ["starting"]
      })
    );
    expect(result.recommendations.map((item) => item.type)).toContain(
      "institutional-site"
    );
  });
  it("recommends automation when efficiency is weak", () => {
    const result = calculateDiagnostic(
      withAnswers({
        objective: ["save_time"],
        contact: ["slow"],
        time_drains: ["data", "followup", "billing"],
        moment: ["growing"]
      })
    );
    expect(result.recommendations[0].type).toBe("automation");
  });
  it("gates the AI agent behind repeated questions", () => {
    const withoutSignal = calculateDiagnostic(withAnswers({ contact: ["slow"] }));
    const withSignal = calculateDiagnostic(withAnswers({ contact: ["repeated"] }));
    expect(withoutSignal.recommendations.map((item) => item.type)).not.toContain(
      "ai-agent"
    );
    expect(withSignal.recommendations.map((item) => item.type)).toContain("ai-agent");
  });
  it("keeps every score within zero and one hundred", () => {
    const result = calculateDiagnostic(
      withAnswers({
        discovery: ["unknown"],
        presence: ["no_site"],
        contact: ["unanswered"],
        time_drains: ["questions", "data", "billing"],
        moment: ["starting"]
      })
    );
    expect(
      Object.values(result.pillarScores).every((score) => score >= 0 && score <= 100)
    ).toBe(true);
  });
  it("uses the approved score bands", () => {
    const result = calculateDiagnostic(
      withAnswers({
        discovery: ["website"],
        presence: ["organized"],
        contact: ["fast"],
        time_drains: ["none"],
        moment: ["scaling"]
      })
    );
    expect(["initial", "developing", "growth", "advanced", "scale-ready"]).toContain(
      result.band
    );
  });
  it("returns at most three recommendations", () => {
    const result = calculateDiagnostic(
      withAnswers({
        presence: ["no_site"],
        contact: ["repeated"],
        moment: ["starting"]
      })
    );
    expect(result.recommendations.length).toBeLessThanOrEqual(3);
  });
  it("returns at most two strengths", () => {
    const result = calculateDiagnostic(
      withAnswers({
        presence: ["organized"],
        contact: ["fast"],
        time_drains: ["none"],
        moment: ["scaling"]
      })
    );
    expect(result.strengths.length).toBeLessThanOrEqual(2);
  });
  it("records the scoring and rules versions", () => {
    const result = calculateDiagnostic(emptyDiagnosticAnswers());
    expect(result.scoringVersion).toBe("1.0.0");
    expect(result.rulesVersion).toBe("1.0.0");
  });
});

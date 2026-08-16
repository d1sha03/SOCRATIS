import type { BeliefModel, ConceptId } from "./types";
import { CONCEPT_MAP } from "./mockData";

/* ------------------------------------------------------------------ */
/*  SOCRATIS reasoning engine                                          */
/*  Deterministic, local, simulated. No model, no authority.           */
/* ------------------------------------------------------------------ */

export const CONCEPT_IDS: ConceptId[] = [
  "freedom",
  "safety",
  "privacy",
  "fairness",
  "innovation",
  "community",
];

const INITIAL_W: Record<ConceptId, number> = {
  freedom: 0.84,
  innovation: 0.78,
  safety: 0.62,
  community: 0.6,
  privacy: 0.55,
  fairness: 0.5,
};

const AFTER_W: Record<ConceptId, number> = {
  freedom: 0.76,
  safety: 0.71,
  innovation: 0.7,
  community: 0.63,
  privacy: 0.58,
  fairness: 0.55,
};

const clamp = (v: number, lo = 0.06, hi = 0.94) =>
  Math.min(hi, Math.max(lo, v));

export function initialModel(): BeliefModel {
  return {
    weights: { ...INITIAL_W },
    confidence: 72,
    openness: 0.5,
    evidence: { diversity: 44, sources: 5, contrasting: 1 },
    strongestValue: "freedom",
    strongestInfluence: "Personal experience",
    leastExaminedAssumption: "Institutional overreach",
  };
}

/** The model after a full reflection — used verbatim in the guided demo. */
export function afterReflectionModel(confidence = 72): BeliefModel {
  return {
    weights: { ...AFTER_W },
    confidence,
    openness: 0.66,
    evidence: { diversity: 54, sources: 6, contrasting: 2 },
    strongestValue: "freedom",
    strongestInfluence: "Personal experience",
    leastExaminedAssumption: "Institutional overreach",
  };
}

/** A calmer, more balanced rendering of a model (for the Fracture room). */
export function calmedModel(model: BeliefModel): BeliefModel {
  const weights = { ...model.weights };
  for (const id of CONCEPT_IDS) {
    weights[id] = clamp(weights[id] + (0.63 - weights[id]) * 0.28);
  }
  return { ...model, weights };
}

/* ------------------------------------------------------------------ */
/*  Keyword lexicons — deliberately rough, never authoritative.        */
/*  The engine responds to *direction*, not to right or wrong.         */
/* ------------------------------------------------------------------ */

const LEXICON: Record<ConceptId, string[]> = {
  freedom: [
    "freedom",
    "free",
    "choice",
    "liberty",
    "expression",
    "censorship",
    "right",
  ],
  safety: [
    "safety",
    "safe",
    "protect",
    "harm",
    "risk",
    "danger",
    "security",
    "threat",
    "dangerous",
  ],
  privacy: ["privacy", "private", "data", "surveillance", "tracking"],
  fairness: ["fair", "equal", "justice", "impartial", "due process", "unfair"],
  innovation: [
    "innovation",
    "innovate",
    "progress",
    "creativity",
    "develop",
    "growth",
    "new",
    "technology",
    "evolve",
  ],
  community: [
    "community",
    "family",
    "children",
    "kids",
    "society",
    "together",
    "people",
    "belonging",
  ],
};

const NEGATION = /\b(not|don'?t|never|less|fewer|no|without|against)\b/i;

const scoreText = (text: string, words: string[]): number => {
  const t = text.toLowerCase();
  let score = 0;
  for (const w of words) {
    if (t.includes(w)) score += 1;
  }
  return score;
};

export interface AnswerResult {
  model: BeliefModel;
  note: string;
  /** the values this answer moved — they bloom in the artwork */
  affect: ConceptId[];
}

/**
 * The dialogue never judges — it only lets the person's own words
 * move the weights a little. Steps are small; nothing is ever final.
 */
export function applyAnswer(
  model: BeliefModel,
  questionIndex: number,
  text: string,
): AnswerResult {
  const weights = { ...model.weights };
  const evidence = { ...model.evidence };
  let openness = model.openness;
  const negated = NEGATION.test(text);
  const t = text.toLowerCase();
  const affected: ConceptId[] = [];
  let note = "";

  for (const id of CONCEPT_IDS) {
    const s = scoreText(t, LEXICON[id]);
    if (s > 0) {
      let delta = Math.min(0.05, s * 0.028);
      if (negated) delta = -delta;
      weights[id] = clamp(weights[id] + delta);
      affected.push(id);
    }
  }

  if (questionIndex === 0) {
    // "What evidence would change your mind?" — openness, not certainty.
    if (/(evidence|source|research|study|data|report|finding|contrast)/.test(t)) {
      evidence.diversity = clamp(evidence.diversity + 12, 5, 95);
      evidence.sources += 2;
      evidence.contrasting += 1;
      openness += 0.1;
      note = "You asked for evidence. The field has shifted to make room for it.";
    } else {
      evidence.diversity = clamp(evidence.diversity + 5, 5, 95);
      note = "The field has shifted — slowly, as fields do.";
    }
  }

  if (questionIndex === 1) {
    // "Which value are you protecting?" — name it, and it grows in view.
    let best: ConceptId | null = null;
    let bestScore = 0;
    for (const id of CONCEPT_IDS) {
      const s = scoreText(t, LEXICON[id]);
      if (s > bestScore) {
        bestScore = s;
        best = id;
      }
    }
    if (best && bestScore > 0) {
      weights[best] = clamp(weights[best] + 0.04);
      affected.push(best);
      note = `${CONCEPT_MAP[best].name} seems to carry your reasoning. That is not a verdict — it is a contour.`;
    } else {
      note = "No single value answered. The field stays as it is.";
    }
  }

  if (questionIndex === 2) {
    // "Would you change if someone you trusted disagreed?" — a real question.
    if (/(yes|maybe|depends|would|might|likely|perhaps|if)/.test(t)) {
      evidence.contrasting += 1;
      affected.push("community");
      note = "You left the door open. The field breathes a little wider.";
    } else if (/(no|won'?t|never|definitely not)/.test(t)) {
      note = "Firm — and firmness is also information.";
    } else {
      note = "The field is still.";
    }
  }

  return {
    model: {
      ...model,
      weights,
      evidence,
      openness: clamp(openness, 0.05, 0.95),
    },
    note,
    affect: affected,
  };
}

/**
 * After the dialogue, compose the final model.
 * In demo mode this is exactly the predetermined reflection.
 */
export function composeFinalModel(
  base: BeliefModel,
  certainty: number,
  answers: string[],
  demo: boolean,
  mirrorChoice: "evidence" | "expectation",
): BeliefModel {
  if (demo) {
    const m = afterReflectionModel(certainty);
    // the mirror choice shapes the evidence profile
    if (mirrorChoice === "evidence") {
      m.evidence = { diversity: 66, sources: 8, contrasting: 3 };
    }
    return m;
  }

  let m = { ...base, confidence: certainty };
  for (let i = 0; i < Math.min(answers.length, 3); i++) {
    if (answers[i] && answers[i].trim().length > 1) {
      m = applyAnswer(m, i, answers[i]).model;
    }
  }
  m = { ...m, openness: clamp(m.openness + 0.12, 0.05, 0.95) };
  const finalW = { ...AFTER_W };
  for (const id of CONCEPT_IDS) {
    finalW[id] = clamp(m.weights[id] * 0.55 + AFTER_W[id] * 0.45);
  }

  let strongestValue: ConceptId = "freedom";
  let strongestW = -1;
  for (const id of CONCEPT_IDS) {
    if (finalW[id] > strongestW) {
      strongestW = finalW[id];
      strongestValue = id;
    }
  }
  const q1 = (answers[0] ?? "").toLowerCase();
  const strongestInfluence =
    /(evidence|source|research|study|data|report|finding)/.test(q1)
      ? "Evidence"
      : "Personal experience";

  return {
    ...m,
    weights: finalW,
    confidence: certainty,
    strongestValue,
    strongestInfluence,
    evidence:
      mirrorChoice === "evidence"
        ? { ...m.evidence, diversity: clamp(m.evidence.diversity + 12, 5, 95), sources: m.evidence.sources + 2, contrasting: m.evidence.contrasting + 1 }
        : m.evidence,
  };
}

/* ------------------------------------------------------------------ */
/*  SOCRATIS — shared types                                            */
/* ------------------------------------------------------------------ */

export type ConceptId =
  | "freedom"
  | "safety"
  | "privacy"
  | "fairness"
  | "innovation"
  | "community";

export interface ConceptMeta {
  id: ConceptId;
  name: string;
  /** one-line sense of the value, as the user experiences it */
  tagline: string;
  influence: "High" | "Moderate" | "Quiet";
  /** what feeds the concept, shown in the museum label */
  connections: string[];
  color: string;
}

export interface EvidenceProfile {
  /** 0..100 — how diverse the sources are */
  diversity: number;
  sources: number;
  contrasting: number;
}

export interface BeliefModel {
  weights: Record<ConceptId, number>;
  /** 0..100 — certainty the person carries (information, never a score) */
  confidence: number;
  /** 0..1 — openness to having the mind changed */
  openness: number;
  evidence: EvidenceProfile;
  strongestValue: ConceptId;
  strongestInfluence: string;
  leastExaminedAssumption: string;
}

export type RoomId =
  | "landing"
  | "question"
  | "position"
  | "cooling"
  | "mirror"
  | "atlas"
  | "fracture"
  | "charter"
  | "circle"
  | "final";

/* the museum map — room number, name, the question it asks */
export const ROOMS: { id: RoomId; n: string; title: string; question: string }[] = [
  { id: "question", n: "01", title: "The Question", question: "What do you believe?" },
  { id: "cooling", n: "02", title: "The Pause", question: "What are you reacting to?" },
  { id: "mirror", n: "03", title: "The Mirror", question: "What is shaping your conclusion?" },
  { id: "atlas", n: "04", title: "The Atlas", question: "What does your reasoning look like?" },
  { id: "fracture", n: "05", title: "The Fracture", question: "Where do your values conflict?" },
  { id: "charter", n: "06", title: "The Charter", question: "What do you want to remember about your thinking?" },
  { id: "circle", n: "07", title: "The Circle", question: "How does another person's reasoning differ from yours?" },
];

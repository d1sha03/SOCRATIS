import type { ConceptMeta, ConceptId } from "./types";

/* ------------------------------------------------------------------ */
/*  The six values carried by the reasoning landscape                  */
/* ------------------------------------------------------------------ */

export const CONCEPTS: ConceptMeta[] = [
  {
    id: "freedom",
    name: "Freedom",
    tagline: "Room to speak and choose",
    influence: "High",
    connections: ["Speech", "Choice", "Self-expression", "Innovation"],
    color: "#C89B5A",
  },
  {
    id: "safety",
    name: "Safety",
    tagline: "Protection from harm",
    influence: "Moderate",
    connections: ["Recent experiences", "News exposure", "Perceived risk"],
    color: "#A9714B",
  },
  {
    id: "privacy",
    name: "Privacy",
    tagline: "A private life of one's own",
    influence: "Moderate",
    connections: ["Personal data", "Surveillance stories", "Online habits"],
    color: "#7885B5",
  },
  {
    id: "fairness",
    name: "Fairness",
    tagline: "Equal treatment of all",
    influence: "Quiet",
    connections: ["Equality", "Procedures", "Justice"],
    color: "#B06274",
  },
  {
    id: "innovation",
    name: "Innovation",
    tagline: "Room for what is new",
    influence: "High",
    connections: ["Progress", "Creativity", "Unknown futures"],
    color: "#9DA175",
  },
  {
    id: "community",
    name: "Community",
    tagline: "Belonging and care",
    influence: "Moderate",
    connections: ["Family", "Local context", "Belonging"],
    color: "#C9755B",
  },
];

export const CONCEPT_MAP: Record<ConceptId, ConceptMeta> = CONCEPTS.reduce(
  (acc, c) => {
    acc[c.id] = c;
    return acc;
  },
  {} as Record<ConceptId, ConceptMeta>,
);

/* ------------------------------------------------------------------ */
/*  Room 01 — the questions                                            */
/* ------------------------------------------------------------------ */

export interface Topic {
  category: string;
  title: string;
  recommended?: boolean;
}

export const TOPICS: Topic[] = [
  {
    category: "TECHNOLOGY",
    title: "Should governments regulate generative AI more strictly?",
    recommended: true,
  },
  {
    category: "SOCIAL MEDIA",
    title: "Should platforms be responsible for political misinformation?",
  },
  {
    category: "EDUCATION",
    title: "Should students be allowed to use AI for most academic work?",
  },
  {
    category: "SOCIETY",
    title: "Does greater online connectivity actually make communities stronger?",
  },
];

/* ------------------------------------------------------------------ */
/*  Room 02 — the cooling period (meditative questions)                */
/* ------------------------------------------------------------------ */

export const COOLING_QUESTIONS = [
  {
    id: "certainty",
    label: "How certain are you?",
    kind: "slider" as const,
    hint: "Slide slowly. The number is information, not a score.",
  },
  {
    id: "mindChange",
    label: "What evidence would genuinely change your mind?",
    kind: "text" as const,
    hint: "One specific thing — an event, an evidence, a person.",
  },
  {
    id: "value",
    label: "Which value are you protecting most strongly?",
    kind: "value" as const,
    hint: "Not an opinion — a value. Something you would defend even against better arguments.",
    options: ["Freedom", "Safety", "Privacy", "Fairness", "Innovation", "Community"],
  },
  {
    id: "experience",
    label: "How much of your position comes from personal experience?",
    kind: "slider" as const,
    hint: "From reading… or from living? Both count. One carries more weight.",
  },
  {
    id: "opposing",
    label: "What is the strongest argument against your position?",
    kind: "text" as const,
    hint: "State it fairly. A good opposing argument is a mirror, not a threat.",
  },
];

/* ------------------------------------------------------------------ */
/*  Room 03 — the mirror intervention                                  */
/* ------------------------------------------------------------------ */

export const MIRROR = {
  heading: "SOCRATIS noticed something.",
  statement:
    "You strongly value freedom, but your reasoning appears to rely on an assumption about institutional overreach — that regulators would implement rules badly or unfairly.",
  question: "Is that assumption supported by evidence — or is it an expectation?",
  choices: [
    {
      id: "evidence",
      label: "Evidence",
      sub: "Something I have observed or read, directly.",
    },
    {
      id: "expectation",
      label: "Expectation",
      sub: "Something I assume will happen, without having seen it.",
    },
  ],
  followUp:
    "An assumption is carrying more weight than you noticed. That is not an error — it is a door.",
};

/* ------------------------------------------------------------------ */
/*  Room 05 — the fracture / before-after                             */
/* ------------------------------------------------------------------ */

export const FRACTURE = {
  tension: "Two values are pulling your reasoning in different directions.",
  pair: ["Freedom", "Safety"] as const,
  pairQuestion: "Which one would you protect if you could not fully preserve both?",
  before: {
    label: "Before reflection",
    text: "I oppose regulation because it limits freedom.",
  },
  after: {
    label: "After reflection",
    text: "I still oppose regulation, but I now recognize that my position depends heavily on how much I trust institutions to implement it.",
  },
  climax:
    "Your position didn't have to change.\nYour understanding of it did.",
};

/* ------------------------------------------------------------------ */
/*  Room 06 — the epistemic charter                                   */
/* ------------------------------------------------------------------ */

export const CHARTER_DEFAULT = [
  "I will distinguish evidence from expectation.",
  "I will notice when emotion changes my certainty.",
  "I will remain open to evidence that could change my mind.",
  "I will not outsource my judgment to an algorithm.",
];

/* ------------------------------------------------------------------ */
/*  Guided demo — one strong scenario                                  */
/* ------------------------------------------------------------------ */

export const DEMO: {
  topic: string;
  position: number;
  positionLabel: string;
  why: string;
  certainty: number;
  mindChange: string;
  value: string;
  experience: number;
  opposing: string;
  mirrorChoice: "evidence" | "expectation";
} = {
  topic: TOPICS[0].title,
  position: 72,
  positionLabel: "AGAINST",
  why: "I worry that strict regulation could restrict innovation and individual freedom before we understand how AI will evolve.",
  certainty: 72,
  mindChange:
    "Strong evidence that regulation improves safety without significantly restricting innovation.",
  value: "Freedom",
  experience: 45,
  opposing: "I might underestimate the harms of unregulated AI.",
  mirrorChoice: "expectation",
};

/* ------------------------------------------------------------------ */
/*  Room 07 — the circle (aggregate only)                              */
/* ------------------------------------------------------------------ */

export const CIRCLE = {
  code: "SC-4821",
  participants: 15,
  topic: "Should governments regulate generative AI more strictly?",
  share: ["Safety", "Freedom", "Fairness"],
  sharedLine: "15 people. 3 shared values. 4 different assumptions.",
  diverges: [
    {
      label: "Institutional trust",
      from: "HIGH",
      to: "LOW",
    },
    {
      label: "Perceived risk",
      from: "LOW",
      to: "HIGH",
    },
  ],
  evidence: ["Academic", "Personal", "News", "Experience"],
  narrative:
    "Most disagreement emerged not from different values, but from different assumptions.",
  facilitator:
    "Two participants strongly value freedom, but reached opposite conclusions. What assumption separates them?",
};

export const KIT_CARDS = [
  { name: "Position card", line: "What do you hold?" },
  { name: "Value card", line: "What are you protecting?" },
  { name: "Assumption card", line: "What are you taking for granted?" },
  { name: "Evidence card", line: "What have you actually seen?" },
  { name: "Challenge card", line: "What is the strongest objection?" },
  { name: "Perspective card", line: "How does it look from there?" },
];

export const REASONING_MAP = ["VALUE", "ASSUMPTION", "EVIDENCE", "POSITION"];

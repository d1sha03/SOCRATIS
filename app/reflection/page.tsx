"use client";

/* ------------------------------------------------------------------ */
/*  THE MUSEUM OF THINKING — the reflection journey                    */
/*  A single continuous walk: entrance → seven rooms → closing.        */
/*  The artwork persists across every room — and changes.              */
/* ------------------------------------------------------------------ */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BeliefModel, RoomId } from "@/lib/types";
import { ROOMS } from "@/lib/types";
import {
  initialModel,
  applyAnswer,
  composeFinalModel,
} from "@/lib/reasoningEngine";
import { DEMO } from "@/lib/mockData";
import { RothkoField } from "@/components/RothkoField";
import { InkButton } from "@/components/InkButton";
import { QuestionRoom } from "@/components/rooms/QuestionRoom";
import { PositionRoom } from "@/components/rooms/PositionRoom";
import {
  CoolingRoom,
  type CoolingAnswers,
} from "@/components/rooms/CoolingRoom";
import { MirrorRoom } from "@/components/rooms/MirrorRoom";
import { AtlasRoom } from "@/components/rooms/AtlasRoom";
import { FractureRoom } from "@/components/rooms/FractureRoom";
import { CharterRoom } from "@/components/rooms/CharterRoom";
import { CircleRoom } from "@/components/rooms/CircleRoom";
import { FinalRoom } from "@/components/rooms/FinalRoom";

const ROOM_LABEL: Partial<Record<RoomId, string>> = {
  question: "01 · The Question",
  position: "01 · Where do you stand?",
  cooling: "02 · The Pause",
  mirror: "03 · The Mirror",
  atlas: "04 · The Atlas",
  fracture: "05 · The Fracture",
  charter: "06 · The Charter",
  circle: "07 · The Circle",
  final: "Closing",
};

const fade = {
  initial: { opacity: 0, scale: 0.996 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.002 },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
};

function PaintVeil() {
  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 z-30 pointer-events-none bg-gallery-deep"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

export default function ReflectionJourney() {
  const [room, setRoom] = useState<RoomId>("landing");
  const [demo, setDemo] = useState(false);

  // room data
  const [topic, setTopic] = useState<string | null>(null);
  const [position, setPosition] = useState(50);
  const [why, setWhy] = useState("");
  const [cooling, setCooling] = useState<CoolingAnswers>({
    certainty: 50,
    mindChange: "",
    value: null,
    experience: 50,
    opposing: "",
  });
  const [mirrorChoice, setMirrorChoice] = useState<"evidence" | "expectation">(
    "expectation",
  );
  const [model, setModel] = useState<BeliefModel>(() => initialModel());
  const [finalModel, setFinalModel] = useState<BeliefModel | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search.includes("demo=1")) {
      setDemo(true);
      setPosition(DEMO.position);
      setWhy(DEMO.why);
      setCooling({
        certainty: DEMO.certainty,
        mindChange: DEMO.mindChange,
        value: DEMO.value,
        experience: DEMO.experience,
        opposing: DEMO.opposing,
      });
      setMirrorChoice(DEMO.mirrorChoice);
      setTopic(DEMO.topic);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const id = window.setTimeout(() => {
      stageRef.current?.focus({ preventScroll: true });
    }, 350);
    return () => window.clearTimeout(id);
  }, [room]);

  const go = (r: RoomId) => setRoom(r);

  const toggleDemo = () => {
    setDemo((d) => {
      const next = !d;
      if (next) {
        setPosition(DEMO.position);
        setWhy(DEMO.why);
        setCooling({
          certainty: DEMO.certainty,
          mindChange: DEMO.mindChange,
          value: DEMO.value,
          experience: DEMO.experience,
          opposing: DEMO.opposing,
        });
        setMirrorChoice(DEMO.mirrorChoice);
        setTopic(DEMO.topic);
      }
      return next;
    });
  };

  /* cooling ends → the answers quietly shape the model used in the atlas */
  const handleCoolingDone = (a: CoolingAnswers) => {
    setCooling(a);
    let m = initialModel();
    m = applyAnswer(m, 0, a.mindChange || " ").model;
    m = applyAnswer(m, 1, a.value || " ").model;
    m = applyAnswer(m, 2, a.opposing || " ").model;
    setModel(m);
    go("mirror");
  };

  const handleMirrorChoice = (c: "evidence" | "expectation") =>
    setMirrorChoice(c);

  /* the after-model is composed before the Fracture room, so the
     painting can visibly change between its two panels */
  const enterFracture = () => {
    setFinalModel(
      composeFinalModel(
        initialModel(),
        cooling.certainty,
        [cooling.mindChange, cooling.value ?? "", cooling.opposing],
        demo,
        mirrorChoice,
      ),
    );
    go("fracture");
  };

  const finishReflection = () => go("charter");

  return (
    <main className="relative">
      {room !== "landing" && (
        <div className="fixed top-0 inset-x-0 z-40 px-6 md:px-10 py-5 flex items-center justify-between pointer-events-none">
          <p className="font-serif text-[0.95rem] tracking-[0.3em] text-ink/90 pointer-events-auto">
            SOCRATIS
          </p>
          <p className="eyebrow !text-[0.54rem] hidden md:block">
            {ROOM_LABEL[room]}
          </p>
          <a
            href="/"
            className="pointer-events-auto text-[0.6rem] uppercase tracking-wide2 text-ink-faint hover:text-gold transition-colors duration-500"
          >
            Leave
          </a>
        </div>
      )}

      <div
        ref={stageRef}
        tabIndex={-1}
        className="outline-none"
        aria-label="Museum of Thinking reflection journey"
      >
        <AnimatePresence mode="wait">
          {room === "landing" && (
            <motion.div key="landing" {...fade} className="relative min-h-screen">
              <PaintVeil />
              <Arrival demo={demo} onDemo={toggleDemo} onBegin={() => go("question")} />
            </motion.div>
          )}

          {room === "question" && (
            <motion.div key="question" {...fade} className="relative">
              <PaintVeil />
              <QuestionRoom
                selected={topic}
                demo={demo}
                onSelect={setTopic}
                onContinue={() => go("position")}
              />
            </motion.div>
          )}

          {room === "position" && (
            <motion.div key="position" {...fade} className="relative">
              <PaintVeil />
              <PositionRoom
                position={position}
                why={why}
                onPosition={setPosition}
                onWhy={setWhy}
                onContinue={() => go("cooling")}
              />
            </motion.div>
          )}

          {room === "cooling" && (
            <motion.div key="cooling" {...fade} className="relative">
              <PaintVeil />
              <CoolingRoom demo={demo} initial={cooling} onDone={handleCoolingDone} />
            </motion.div>
          )}

          {room === "mirror" && (
            <motion.div key="mirror" {...fade} className="relative">
              <PaintVeil />
              <MirrorRoom
                demo={demo}
                onChoice={handleMirrorChoice}
                onContinue={() => go("atlas")}
              />
            </motion.div>
          )}

          {room === "atlas" && (
            <motion.div key="atlas" {...fade} className="relative">
              <PaintVeil />
              <AtlasRoom model={model} onNext={enterFracture} />
            </motion.div>
          )}

          {room === "fracture" && (
            <motion.div key="fracture" {...fade} className="relative">
              <PaintVeil />
              <FractureRoom
                demo={demo}
                beforeModel={model}
                afterModel={finalModel ?? model}
                onDone={finishReflection}
              />
            </motion.div>
          )}

          {room === "charter" && finalModel && (
            <motion.div key="charter" {...fade} className="relative">
              <PaintVeil />
              <CharterRoom onNext={() => go("circle")} />
            </motion.div>
          )}

          {room === "circle" && (
            <motion.div key="circle" {...fade} className="relative">
              <PaintVeil />
              <CircleRoom onNext={() => go("final")} />
            </motion.div>
          )}

          {room === "final" && (
            <motion.div key="final" {...fade} className="relative min-h-screen">
              <PaintVeil />
              <FinalRoom onRestart={() => (window.location.href = "/reflection")} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  THE ENTRANCE                                                       */
/* ------------------------------------------------------------------ */

function Arrival({
  demo,
  onDemo,
  onBegin,
}: {
  demo: boolean;
  onDemo: () => void;
  onBegin: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 7, ease: "linear" }}
        className="absolute inset-0"
      >
        <RothkoField />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.6 }}
          className="eyebrow !text-[0.56rem]"
        >
          SOCRATIS / THE MUSEUM OF THINKING / DIGITAL, INTERACTIVE / 2026
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.2, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 font-serif font-light text-[clamp(2.4rem,7vw,4.6rem)] leading-[1.12] text-ink max-w-4xl"
        >
          Before you defend the thought,
          <br />
          <span className="italic text-gold">observe it.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.8, delay: 2.2 }}
          className="mt-8 text-[0.68rem] uppercase tracking-wide2 text-ink-faint"
        >
          Don&apos;t outsource your judgment. Understand it.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 2.9 }}
          className="mt-12"
        >
          <InkButton variant="solid" arrow onClick={onBegin}>
            Begin a reflection
          </InkButton>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 3.5 }}
          className="mt-6 text-[0.58rem] tracking-[0.28em] uppercase text-ink-faint max-w-xs leading-loose"
        >
          Your answers belong to you.
          <br />
          SOCRATIS does not tell you what to believe.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 4 }}
        className="absolute bottom-8 inset-x-0 flex items-center justify-center gap-10"
      >
        <a
          href="/collective"
          className="text-[0.58rem] uppercase tracking-wide2 text-ink-faint hover:text-gold transition-colors duration-500"
        >
          The Circle
        </a>
        <button
          onClick={onDemo}
          aria-pressed={demo}
          className="flex items-center gap-3 text-[0.58rem] uppercase tracking-wide2 text-ink-faint hover:text-gold transition-colors duration-500 cursor-pointer"
        >
          <span
            aria-hidden
            className={`w-9 h-[18px] rounded-full border transition-colors duration-700 relative ${
              demo ? "bg-gold/25 border-gold" : "bg-transparent border-ink-line"
            }`}
          >
            <span
              className={`absolute top-[2px] w-[12px] h-[12px] rounded-full transition-all duration-700 ${
                demo
                  ? "left-[18px] bg-gold shadow-[0_0_8px_rgba(230,184,92,0.9)]"
                  : "left-[2px] bg-ink-faint"
              }`}
            />
          </span>
          Guided demo
        </button>
      </motion.div>
    </div>
  );
}

/* keep ROOMS import referenced for the floor-plan footer if needed */
void ROOMS;

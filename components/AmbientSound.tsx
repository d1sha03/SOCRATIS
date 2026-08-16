"use client";

/* A tiny optional ambience layer — gallery room tone, generated live with
   WebAudio. Nothing is played until the visitor asks for it. */

import { useEffect, useRef, useState } from "react";

interface Engine {
  stop: () => void;
}

export function AmbientSound() {
  const [on, setOn] = useState(false);
  const [failed, setFailed] = useState(false);
  const engineRef = useRef<Engine | null>(null);

  useEffect(() => {
    return () => {
      engineRef.current?.stop();
    };
  }, []);

  const toggle = async () => {
    if (on) {
      engineRef.current?.stop();
      engineRef.current = null;
      setOn(false);
      return;
    }
    try {
      const AC: typeof AudioContext | undefined =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) throw new Error("no audio");
      const ctx = new AC();
      await ctx.resume();

      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      // low drone — a room that hums
      const drone = (freq: number, gain: number, type: OscillatorType) => {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = gain;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.05 + Math.random() * 0.04;
        const lfoG = ctx.createGain();
        lfoG.gain.value = gain * 0.35;
        lfo.connect(lfoG);
        lfoG.connect(g.gain);
        o.connect(g);
        g.connect(master);
        o.start();
        lfo.start();
        return () => {
          try {
            o.stop();
            lfo.stop();
          } catch {
            /* already stopped */
          }
        };
      };
      const stops: (() => void)[] = [];
      stops.push(drone(55, 0.045, "sine"));
      stops.push(drone(82.5, 0.022, "triangle"));
      stops.push(drone(110.3, 0.014, "sine"));

      // room tone — barely-audible filtered noise
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const nf = ctx.createBiquadFilter();
      nf.type = "lowpass";
      nf.frequency.value = 180;
      const ng = ctx.createGain();
      ng.gain.value = 0.01;
      noise.connect(nf);
      nf.connect(ng);
      ng.connect(master);
      noise.start();

      master.gain.linearRampToValueAtTime(1, ctx.currentTime + 4);

      engineRef.current = {
        stop: () => {
          master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.6);
          const stopAll = () => {
            stops.forEach((s) => s());
            try {
              noise.stop();
            } catch {
              /* already stopped */
            }
          };
          window.setTimeout(stopAll, 1700);
        },
      };
      setOn(true);
    } catch {
      setFailed(true);
    }
  };

  if (failed) return null;

  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn off gallery ambience" : "Turn on gallery ambience"}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 border border-ink-line bg-gallery-surface/70 backdrop-blur-[2px] px-4 py-2.5 text-[0.56rem] uppercase tracking-[0.28em] text-ink-faint hover:text-gold hover:border-gold-seam/50 transition-colors duration-700 cursor-pointer"
    >
      {on ? (
        <span className="flex h-3 items-end gap-[2.5px]" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="eq-bar w-[2px] rounded-full bg-gold"
              style={{ height: "100%", animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </span>
      ) : (
        <span
          aria-hidden
          className="inline-block w-1.5 h-1.5 rounded-full bg-ink-line"
        />
      )}
      {on ? "Room tone" : "Ambience"}
    </button>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang, PersonaId } from "@/lib/types";
import { tx } from "@/components/shell/copy";

/** Roughly one in three persona replies arrives as a voice message (stable per message). */
export function isVoice(key: string): boolean {
  if (key.startsWith("greet-")) return false;
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h % 3 === 0;
}

/** Estimated speaking time in seconds (Chinese ~4 chars/s, English ~2.6 words/s). */
function seconds(text: string, lang: Lang): number {
  const n = lang === "zh" ? text.replace(/\s/g, "").length / 4 : text.split(/\s+/).length / 2.6;
  return Math.max(2, Math.min(60, Math.round(n)));
}

/** Per-persona voice: female voices for Ada and A-Jin, different pitch/rate for each. */
const VOICE: Record<PersonaId, { female: boolean; pitch: number; rate: number }> = {
  confucius: { female: false, pitch: 0.75, rate: 0.85 },
  napoleon: { female: false, pitch: 1.0, rate: 1.12 },
  dufu: { female: false, pitch: 0.85, rate: 0.88 },
  ibnbattuta: { female: false, pitch: 1.05, rate: 1.02 },
  ada: { female: true, pitch: 1.1, rate: 1.0 },
  artisan: { female: true, pitch: 1.2, rate: 0.95 },
};

const FEMALE = /xiaoxiao|xiaoyi|huihui|yaoyao|xiaohan|xiaomeng|female|zira|aria|jenny|sonia|libby/i;
const MALE = /yunxi|yunjian|yunyang|kangkang|male|david|guy|ryan|davis/i;

function pickVoice(lang: Lang, female: boolean): SpeechSynthesisVoice | undefined {
  const all = window.speechSynthesis.getVoices();
  const want = lang === "zh" ? /^zh/i : /^en/i;
  const pool = all.filter((v) => want.test(v.lang));
  return pool.find((v) => (female ? FEMALE : MALE).test(v.name)) ?? pool[0];
}

/** WeChat-style voice bubble: tap to play (Web Speech API), red dot until played, "转文字" reveals the text. */
export function VoiceBubble({ text, personaId, lang }: { text: string; personaId?: PersonaId; lang: Lang }) {
  const [playing, setPlaying] = useState(false);
  const [heard, setHeard] = useState(false);
  const [showText, setShowText] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const secs = seconds(text, lang);
  const width = Math.min(240, 72 + secs * 6);

  useEffect(() => () => {
    if (utterRef.current) window.speechSynthesis?.cancel();
  }, []);

  const toggle = () => {
    const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
    setHeard(true);
    if (!synth) {
      setShowText(true);
      return;
    }
    if (playing) {
      synth.cancel();
      setPlaying(false);
      return;
    }
    synth.cancel();
    const v = VOICE[personaId ?? "confucius"];
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "zh" ? "zh-CN" : "en-GB";
    const voice = pickVoice(lang, v.female);
    if (voice) u.voice = voice;
    u.pitch = v.pitch;
    u.rate = v.rate;
    u.onend = () => setPlaying(false);
    u.onerror = () => setPlaying(false);
    utterRef.current = u;
    setPlaying(true);
    synth.speak(u);
  };

  return (
    <div className="flex flex-col items-start gap-1.5">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          aria-label={`${tx("voice", lang)} ${secs}″`}
          className="wx-bubble in flex items-center gap-2 text-left"
          style={{ width }}
        >
          <svg viewBox="0 0 24 24" className={`size-5 shrink-0 text-[var(--wx-text)] ${playing ? "wx-voice-playing" : ""}`} aria-hidden>
            <path d="M5 12a1.6 1.6 0 1 0 0 .01" fill="currentColor" />
            <path className="wx-arc2" d="M9 7.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path className="wx-arc3" d="M13 4.5a10 10 0 0 1 0 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="ml-auto text-[15px] tabular-nums text-[var(--wx-text)]">{secs}″</span>
        </button>
        {!heard ? <span className="size-2 rounded-full bg-[var(--wx-red)]" aria-hidden /> : null}
      </div>
      {showText ? (
        <div className="wx-msg max-w-full rounded-md bg-white/80 px-3 py-2 text-[15px] leading-[1.6] text-[#4c4c4c]">{text}</div>
      ) : (
        <button type="button" onClick={() => setShowText(true)} className="pl-1 text-[12.5px] text-[var(--wx-blue)] hover:underline">
          {tx("toText", lang)}
        </button>
      )}
    </div>
  );
}

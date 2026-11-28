/* eslint-disable @next/next/no-img-element -- static portrait plates from /public, already compressed */
import type { Persona, Lang } from "@/lib/types";
import { pick } from "@/lib/i18n";

/** Round portrait avatar with a gold hairline; falls back to the persona seal. */
export function Avatar({
  persona,
  lang,
  size = 40,
  className = "",
}: {
  persona: Persona;
  lang: Lang;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-ivory-deep ring-1 ring-gold/45 ring-offset-1 ring-offset-paper ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="absolute font-display text-ink-soft" style={{ fontSize: size * 0.42 }} aria-hidden>
        {persona.seal}
      </span>
      <img
        src={persona.portrait}
        alt={pick(persona.name, lang)}
        className="relative size-full object-cover [filter:sepia(0.12)_saturate(0.95)]"
        loading="lazy"
      />
    </span>
  );
}

/** Overlapping avatars for the group room. */
export function AvatarStack({ personas, lang, size = 28 }: { personas: Persona[]; lang: Lang; size?: number }) {
  return (
    <span className="flex items-center">
      {personas.map((p, i) => (
        <span key={p.id} style={{ marginLeft: i === 0 ? 0 : -size * 0.32, zIndex: personas.length - i }} className="relative">
          <Avatar persona={p} lang={lang} size={size} />
        </span>
      ))}
    </span>
  );
}

/* eslint-disable @next/next/no-img-element -- static portrait plates from /public, already compressed */
import type { Persona, Lang } from "@/lib/types";
import { pick } from "@/lib/i18n";

/** WeChat-style avatar: rounded square (or circle), falls back to the persona seal. */
export function Avatar({
  persona,
  lang,
  size = 40,
  round = false,
  className = "",
}: {
  persona: Persona;
  lang: Lang;
  size?: number;
  round?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[var(--wx-bg)] ${
        round ? "rounded-full" : "rounded-[6px]"
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <span className="absolute font-semibold text-[var(--wx-sub)]" style={{ fontSize: size * 0.42 }} aria-hidden>
        {persona.seal}
      </span>
      <img
        src={persona.portrait}
        alt={pick(persona.name, lang)}
        className="relative size-full object-cover object-[50%_20%]"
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
        <span
          key={p.id}
          style={{ marginLeft: i === 0 ? 0 : -size * 0.3, zIndex: personas.length - i }}
          className="relative rounded-full ring-2 ring-white"
        >
          <Avatar persona={p} lang={lang} size={size} round />
        </span>
      ))}
    </span>
  );
}

/** 3x3 group avatar, like a WeChat group chat icon. */
export function GroupAvatar({ personas, lang, size = 44 }: { personas: Persona[]; lang: Lang; size?: number }) {
  const cell = (size - 6) / 3;
  return (
    <span
      className="grid shrink-0 grid-cols-3 content-center justify-center gap-[1.5px] overflow-hidden rounded-[6px] bg-[#dcdcdc] p-[1.5px]"
      style={{ width: size, height: size }}
      title={personas.map((p) => pick(p.name, lang)).join(lang === "zh" ? "、" : ", ")}
      aria-hidden
    >
      {personas.slice(0, 6).map((p) => (
        <img key={p.id} src={p.portrait} alt="" className="object-cover object-[50%_20%]" style={{ width: cell, height: cell }} />
      ))}
    </span>
  );
}

/** The user's own avatar (same engraved style as the personas). */
export function MyAvatar({ size = 40, alt, className = "" }: { size?: number; alt: string; className?: string }) {
  return (
    <img
      src="/moments/me.jpg"
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 rounded-[6px] bg-[var(--wx-bg)] object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

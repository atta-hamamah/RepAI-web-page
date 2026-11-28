import { Reveal } from "./Reveal";

/** Two-tone heading: a bright first line and a softer second line. */
export function SectionHeading({
  eyebrow,
  titleA,
  titleB,
  body,
  align = "start",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  titleA: string;
  titleB?: string;
  body?: string;
  align?: "start" | "center";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <Tag className="font-display text-4xl font-light leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
        <span className="block font-normal text-text">{titleA}</span>
        {titleB && <span className="text-gradient-soft block">{titleB}</span>}
      </Tag>
      {body && <p className={`mt-6 text-lg leading-relaxed text-muted text-pretty ${center ? "mx-auto max-w-2xl" : "max-w-xl"}`}>{body}</p>}
    </Reveal>
  );
}

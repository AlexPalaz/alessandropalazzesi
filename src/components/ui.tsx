export const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-16";

/** A display heading whose last line ends with the cobalt point, or question mark. */
export function Title({
  lines,
  as: Tag = "h2",
  className,
}: {
  lines: string[];
  as?: "h1" | "h2";
  className: string;
}) {
  return (
    <Tag className={`display ${className}`}>
      {lines.map((line, index) => (
        <span key={line} className="block">
          {index < lines.length - 1 ? line : line.replace(/\?$/, "")}
          {index === lines.length - 1 && <span className="text-cobalt">{line.endsWith("?") ? "?" : "."}</span>}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Narrow screens only: the stretch of the page kept free for the 3D of scene
 * `scene`. The stage draws that scene inside this box and nowhere else, so the
 * animation scrolls with the page and is never behind text. Wide screens place
 * the subject beside the copy instead, and this box is not rendered.
 */
export function StageSlot({ scene, className }: { scene: number; className: string }) {
  return <div data-stage-slot={scene} aria-hidden="true" className={`xl:hidden ${className}`} />;
}

/** An arrow for links that leave the site. */
export function ArrowOut() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}

/** An arrow for links that stay on the site. */
export function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export const primaryButton =
  "inline-flex h-[52px] cursor-pointer items-center justify-center gap-3 rounded-full bg-ink px-7 text-[15px] font-semibold text-paper transition-transform hover:-translate-y-0.5 active:translate-y-0";

export const textLink =
  "inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold underline underline-offset-[6px] transition-colors hover:text-cobalt";

/** The cobalt dot inside a primary button. */
export function ButtonDot() {
  return <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-[#6f86ff]" />;
}

export const twoDigits = (index: number) => String(index + 1).padStart(2, "0");

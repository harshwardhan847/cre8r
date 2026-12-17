import type { CSSProperties } from "react";
import { BRAND_LOGOS } from "~/constants";
import { cn } from "~/lib/utils";

type Logo = (typeof BRAND_LOGOS)[number];

/**
 * Logos come in every shape, from the square MG badge to the 6:1 Drivefitt
 * wordmark, so one fixed height makes wordmarks look tiny and badges huge.
 * Instead each logo's height is solved from its aspect ratio so that every
 * mark covers roughly the same area (h = √(area / ratio)), clamped so badges
 * don't tower and long wordmarks stay legible. Mobile renders at 75%.
 */
const LOGO_AREA = 5200;
const MIN_HEIGHT = 26;
const MAX_HEIGHT = 58;

const logoHeight = ({ width, height }: Logo) =>
  Math.round(
    Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, Math.sqrt(LOGO_AREA / (width / height)))),
  );

type RowProps = {
  logos: readonly Logo[];
  reverse?: boolean;
  /** Seconds for one full loop. */
  duration: number;
};

const LogoRow = ({ logos, reverse, duration }: RowProps) => (
  <div className="marquee w-full">
    {/* The list is rendered twice so the -50% loop point in app.css lands
        exactly one copy along. Spacing lives on each logo's right margin, not
        a gap on the track, for the same reason. */}
    <div
      className="marquee-track items-center"
      data-direction={reverse ? "reverse" : undefined}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      {[...logos, ...logos].map((logo, i) => {
        const isClone = i >= logos.length;
        return (
          <img
            key={`${logo.name}-${i}`}
            src={logo.src}
            // The second copy is decoration: screen readers hear each brand once.
            alt={isClone ? "" : logo.name}
            aria-hidden={isClone || undefined}
            width={logo.width}
            height={logo.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ "--h": logoHeight(logo) } as CSSProperties}
            className="mr-10 h-[calc(var(--h)*0.75px)] w-auto shrink-0 object-contain mix-blend-multiply md:mr-16 md:h-[calc(var(--h)*1px)]"
          />
        );
      })}
    </div>
  </div>
);

type Props = {
  /** Two rows split the logos and scroll in opposite directions. */
  rows?: 1 | 2;
  className?: string;
};

/** Every client logo in BRAND_LOGOS, as a CSS-only scrolling band. */
const LogoMarquee = ({ rows = 1, className }: Props) => {
  const rowLogos =
    rows === 2
      ? [
          BRAND_LOGOS.filter((_, i) => i % 2 === 0),
          BRAND_LOGOS.filter((_, i) => i % 2 === 1),
        ]
      : [BRAND_LOGOS];

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-8 overflow-hidden md:gap-10",
        // Fade the logos out at both edges instead of cutting them off.
        "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      {rowLogos.map((logos, i) => (
        <LogoRow
          key={i}
          logos={logos}
          reverse={i === 1}
          duration={logos.length * 3.5}
        />
      ))}
    </div>
  );
};

export default LogoMarquee;

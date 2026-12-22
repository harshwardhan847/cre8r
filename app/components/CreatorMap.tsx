import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "~/lib/utils";

/**
 * A stylised network of creator activations across India: our two hubs, with
 * lines out to cities around the country. Plotted from real longitude and
 * latitude, so the points fall in India's shape without drawing a border.
 * Decorative: the copy beside it carries the meaning.
 */

const VIEW_W = 300;
const VIEW_H = 340;

const project = (lon: number, lat: number) => ({
  x: ((lon - 67.5) / 30) * (VIEW_W - 20) + 10,
  y: ((36 - lat) / 29) * (VIEW_H - 20) + 10,
});

const HUBS = [
  { name: "Gurugram", ...project(77.03, 28.46) },
  { name: "Mumbai", ...project(72.88, 19.08) },
];

// [longitude, latitude, isMetro]
const CITIES: [number, number, boolean][] = [
  [74.8, 34.1, false], [74.9, 31.6, false], [76.8, 30.7, false], [78.0, 30.3, false],
  [75.8, 26.9, true], [80.9, 26.8, true], [83.0, 25.3, false], [85.1, 25.6, false],
  [91.7, 26.1, false], [88.4, 22.6, true], [85.3, 23.3, false], [85.8, 20.3, false],
  [72.6, 23.0, true], [72.8, 21.2, false], [75.9, 22.7, false], [77.4, 23.3, false],
  [79.1, 21.1, false], [81.6, 21.3, false], [73.9, 18.5, true], [78.5, 17.4, true],
  [83.2, 17.7, false], [73.8, 15.5, false], [77.6, 13.0, true], [80.3, 13.1, true],
  [74.9, 12.9, false], [77.0, 11.0, false], [76.3, 9.9, false], [78.1, 9.9, false],
  [70.8, 22.3, false], [82.0, 19.1, false], [80.3, 26.4, true], [78.0, 27.2, false],
  [75.8, 30.9, false], [73.0, 26.3, false], [73.7, 24.6, false], [78.2, 26.2, false],
  [79.9, 23.2, false], [73.8, 20.0, false], [75.3, 19.9, false], [74.2, 16.7, false],
  [75.1, 15.4, false], [76.6, 12.3, false], [76.9, 8.5, false], [80.6, 16.5, false],
  [88.4, 26.7, false], [83.4, 26.8, false], [86.4, 23.8, false], [93.9, 24.8, false],
  [91.9, 25.6, false], [91.3, 23.8, false], [79.8, 11.9, false], [94.6, 27.5, false],
  [87.3, 22.3, false], [84.9, 19.3, false], [77.3, 19.1, false], [72.0, 24.6, false],
  [79.0, 29.2, false], [76.1, 32.2, false], [81.8, 25.4, false], [84.4, 21.5, false],
  [69.7, 23.2, false], [71.5, 26.9, false], [74.6, 28.0, false], [76.5, 21.0, false],
  [78.6, 24.6, false], [80.8, 22.0, false], [82.7, 23.5, false], [86.9, 25.2, false],
  [76.0, 25.2, false], [79.9, 19.6, false], [77.9, 15.8, false], [75.9, 14.4, false],
  [79.1, 14.5, false], [78.7, 12.5, false], [77.5, 10.8, false], [76.5, 17.7, false],
  [81.0, 17.0, false], [74.6, 21.9, false], [72.9, 17.2, false], [83.9, 22.1, false],
  [92.8, 26.6, false], [89.6, 25.9, false], [75.4, 33.0, false], [88.1, 24.1, false],
];

const NODES = CITIES.map(([lon, lat, metro], i) => {
  const p = project(lon, lat);
  // Each city hangs off its nearer hub.
  const hub = HUBS.reduce((best, h) =>
    Math.hypot(h.x - p.x, h.y - p.y) < Math.hypot(best.x - p.x, best.y - p.y) ? h : best,
  );
  const dist = Math.hypot(hub.x - p.x, hub.y - p.y);
  // A gentle arc: bend the midpoint sideways by a share of the distance.
  const mx = (hub.x + p.x) / 2 - (p.y - hub.y) * 0.18;
  const my = (hub.y + p.y) / 2 + (p.x - hub.x) * 0.18;
  return {
    ...p,
    metro,
    hub,
    dist,
    linked: metro || i % 4 === 0,
    path: `M ${hub.x} ${hub.y} Q ${mx} ${my} ${p.x} ${p.y}`,
    i,
  };
});

type Props = {
  className?: string;
  /** Hide the hub labels, for small placements. */
  compact?: boolean;
};

export const CreatorMap = ({ className, compact }: Props) => {
  const reduceMotion = useReducedMotion();
  const gridId = `creator-map-grid-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      aria-hidden="true"
      className={cn("h-full w-full overflow-visible", className)}
    >
      <defs>
        <pattern id={gridId} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" className="fill-neutral-300/60" />
        </pattern>
      </defs>
      <rect width={VIEW_W} height={VIEW_H} fill={`url(#${gridId})`} opacity="0.6" />

      {NODES.filter((node) => node.linked).map((node) => (
        <motion.path
          key={`line-${node.i}`}
          d={node.path}
          fill="none"
          className="stroke-neutral-400/60"
          strokeWidth={0.8}
          strokeDasharray="2 2"
          initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 + node.dist / 250, ease: "easeOut" }}
        />
      ))}

      {NODES.map((node) => (
        <g key={`city-${node.i}`}>
          {!reduceMotion && node.i % 4 === 0 && (
            <motion.circle
              cx={node.x}
              cy={node.y}
              className={node.metro ? "fill-violet-400" : "fill-emerald-400"}
              initial={{ r: 2, opacity: 0.5 }}
              animate={{ r: [2, 10], opacity: [0.5, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: (node.i % 9) * 0.35,
                ease: "easeOut",
              }}
            />
          )}
          <motion.circle
            cx={node.x}
            cy={node.y}
            r={node.metro ? 3.6 : 2.2}
            className={cn(
              "stroke-white",
              node.metro ? "fill-violet-500" : "fill-emerald-500",
            )}
            strokeWidth={1}
            initial={reduceMotion ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.6 + node.dist / 250 }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          />
        </g>
      ))}

      {HUBS.map((hub) => (
        <g key={hub.name}>
          <circle cx={hub.x} cy={hub.y} r={9} className="fill-neutral-900/10" />
          <circle cx={hub.x} cy={hub.y} r={5} className="fill-neutral-900 stroke-white" strokeWidth={1.5} />
          {!compact && (
            <text
              x={hub.x + 10}
              y={hub.y + 4}
              className="fill-neutral-900 text-[11px] font-medium"
            >
              {hub.name}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
};

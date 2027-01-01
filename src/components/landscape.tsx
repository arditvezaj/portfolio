import { WORLD, ridges } from "@/lib/landscape";

/** Defines the ridges once per page. Every screen shows a part of them. */
export function LandscapeDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <g id="ridges">
          {ridges.map((d, i) => (
            <path key={i} d={d} style={{ fill: `var(--ridge-${i + 1})` }} />
          ))}
        </g>
      </defs>
    </svg>
  );
}

/**
 * One landscape, seen through different screens. `x` and `width` choose the
 * part of the panorama this screen looks at.
 */
export function Landscape({
  x = 0,
  width = WORLD.width,
  top = 0,
  className = "",
}: {
  x?: number;
  width?: number;
  top?: number;
  className?: string;
}) {
  return (
    <div className={`sky absolute inset-0 -z-10 ${className}`} aria-hidden="true">
      <svg
        className="h-full w-full"
        viewBox={`${x} ${top} ${width} ${WORLD.height - top}`}
        preserveAspectRatio="xMidYMax slice"
      >
        <use href="#ridges" />
      </svg>
    </div>
  );
}

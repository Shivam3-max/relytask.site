import type { Curve } from "@/lib/results";

const W = 760;
const H = 230;
const PAD = { top: 16, right: 12, bottom: 26, left: 12 };

/**
 * A result's daily figures, as a shape.
 *
 * No y-axis on purpose: the movement is the story and needs no scale, and the
 * client's own numbers are not ours to publish. The ids are suffixed per chart
 * so two of these on one page do not share a gradient.
 */
export default function GrowthChart({ curve, id }: { curve: Curve; id: string }) {
  const { points, markerIndex, markerLabel, startLabel, endLabel, caption } = curve;
  const max = Math.max(...points);
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const x = (i: number) => PAD.left + (i / (points.length - 1)) * innerW;
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;

  const line = points.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(points.length - 1).toFixed(1)} ${PAD.top + innerH} L${x(0).toFixed(1)} ${PAD.top + innerH} Z`;
  const fillId = `growth-fill-${id}`;

  return (
    <figure className="rounded-2xl border border-line bg-paper-2/60 p-4 md:p-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Daily sessions from ${startLabel} to ${endLabel}.${
          markerLabel ? ` ${markerLabel} partway through.` : ""
        }`}
      >
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-flame)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="var(--color-flame)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={PAD.left} x2={W - PAD.right}
            y1={PAD.top + innerH * (1 - f)} y2={PAD.top + innerH * (1 - f)}
            stroke="var(--color-line)" strokeWidth="1"
          />
        ))}

        {markerIndex !== undefined ? (
          <line
            x1={x(markerIndex)} x2={x(markerIndex)} y1={PAD.top} y2={PAD.top + innerH}
            stroke="var(--color-ink-3)" strokeWidth="1" strokeDasharray="3 4" opacity="0.65"
          />
        ) : null}

        <path d={area} fill={`url(#${fillId})`} />
        <path d={line} fill="none" stroke="var(--color-flame)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />

        <text x={PAD.left} y={H - 6} className="t-mono" fill="var(--color-ink-3)" fontSize="11">{startLabel}</text>
        {markerIndex !== undefined && markerLabel ? (
          <text x={x(markerIndex)} y={H - 6} className="t-mono" fill="var(--color-ink-3)" fontSize="11" textAnchor="middle">
            {markerLabel}
          </text>
        ) : null}
        <text x={W - PAD.right} y={H - 6} className="t-mono" fill="var(--color-ink-3)" fontSize="11" textAnchor="end">{endLabel}</text>
      </svg>

      <figcaption className="mt-3 text-[0.8125rem] leading-relaxed text-ink-3">{caption}</figcaption>
    </figure>
  );
}

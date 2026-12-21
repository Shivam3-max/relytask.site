import { LAUNCH_CURVE, LAUNCH_DAY } from "@/lib/results";

const W = 760;
const H = 230;
const PAD = { top: 16, right: 12, bottom: 26, left: 12 };

/**
 * The launch month's daily sessions, as a shape.
 *
 * No y-axis numbers and no client name: the point is the step change on the
 * day the new model went live, which needs no scale to read, and the store's
 * own figures are not ours to publish.
 */
export default function GrowthChart() {
  const max = Math.max(...LAUNCH_CURVE);
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const x = (i: number) => PAD.left + (i / (LAUNCH_CURVE.length - 1)) * innerW;
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;

  const line = LAUNCH_CURVE.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(LAUNCH_CURVE.length - 1).toFixed(1)} ${PAD.top + innerH} L${x(0).toFixed(1)} ${PAD.top + innerH} Z`;
  const launchX = x(LAUNCH_DAY - 1);

  return (
    <figure className="rounded-2xl border border-line bg-paper-2/60 p-4 md:p-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Daily sessions across the launch month: flat for the first ${LAUNCH_DAY - 1} days, then a sustained step up from day ${LAUNCH_DAY} onwards.`}
      >
        <defs>
          <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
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

        {/* The day the new model went live. */}
        <line
          x1={launchX} x2={launchX} y1={PAD.top} y2={PAD.top + innerH}
          stroke="var(--color-ink-3)" strokeWidth="1" strokeDasharray="3 4" opacity="0.65"
        />

        <path d={area} fill="url(#growth-fill)" />
        <path d={line} fill="none" stroke="var(--color-flame)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />

        <text x={PAD.left} y={H - 6} className="t-mono" fill="var(--color-ink-3)" fontSize="11">Day 1</text>
        <text x={launchX} y={H - 6} className="t-mono" fill="var(--color-ink-3)" fontSize="11" textAnchor="middle">
          New model live
        </text>
        <text x={W - PAD.right} y={H - 6} className="t-mono" fill="var(--color-ink-3)" fontSize="11" textAnchor="end">Day 30</text>
      </svg>

      <figcaption className="mt-3 text-[0.8125rem] leading-relaxed text-ink-3">
        Daily sessions across the launch month. Scale deliberately omitted — the
        store&rsquo;s own figures are its to share, not ours.
      </figcaption>
    </figure>
  );
}

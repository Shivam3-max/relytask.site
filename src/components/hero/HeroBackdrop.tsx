/* Static, decorative depth behind the hero. No state, no motion — the orbit
   already carries the movement, so this layer only has to give the white
   something to sit on. Rendered first in the section so every sibling paints
   over it; --ox/--oy track the engine's centre so the bloom, the ray fan and
   the echo rings all radiate from the same point the orbit spins around. */
export default function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden
        [--ox:50%] [--oy:74%] [--bloom:22rem] [--fine:9rem] [--r1:15rem] [--r2:21rem] [--r3:28rem]
        lg:[--ox:74%] lg:[--oy:44%] lg:[--bloom:46rem] lg:[--fine:17rem] lg:[--r1:30rem] lg:[--r2:42rem] lg:[--r3:56rem]"
    >
      {/* ── Wash: warm behind the engine, cool in the corners ─── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(var(--bloom) calc(var(--bloom) * 0.87) at var(--ox) var(--oy), rgba(255,122,24,0.13) 0%, rgba(244,96,11,0.05) 34%, rgba(255,255,255,0) 66%),
            radial-gradient(34rem 30rem at -6% -8%, rgba(43,50,82,0.085) 0%, rgba(43,50,82,0.02) 46%, rgba(255,255,255,0) 74%),
            radial-gradient(30rem 26rem at 4% 104%, rgba(43,50,82,0.06) 0%, rgba(255,255,255,0) 68%),
            linear-gradient(180deg, #fdfdff 0%, #ffffff 46%, #fafbfd 100%)
          `,
        }}
      />

      {/* ── Blueprint grid, dissolved at the edges ─────────────── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(20,24,43,0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(20,24,43,0.07) 1px, transparent 1px)
          `,
          backgroundSize: "76px 76px",
          maskImage:
            "radial-gradient(118% 88% at 50% 38%, #000 0%, #000 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(118% 88% at 50% 38%, #000 0%, #000 40%, transparent 80%)",
        }}
      />

      {/* Finer sub-grid, held tight around the engine so the centre of the
          composition reads as the most "resolved" part of the drawing. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(20,24,43,0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(20,24,43,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "19px 19px",
          maskImage:
            "radial-gradient(var(--fine) var(--fine) at var(--ox) var(--oy), #000 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(var(--fine) var(--fine) at var(--ox) var(--oy), #000 0%, transparent 72%)",
        }}
      />

      {/* ── Ray fan radiating out of the engine ────────────────── */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background: `repeating-conic-gradient(from -7deg at var(--ox) var(--oy),
            rgba(244,96,11,0.05) 0deg 1.4deg,
            rgba(255,255,255,0) 1.4deg 15deg)`,
          maskImage:
            "radial-gradient(30rem 30rem at var(--ox) var(--oy), transparent 0%, transparent 26%, #000 44%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(30rem 30rem at var(--ox) var(--oy), transparent 0%, transparent 26%, #000 44%, transparent 72%)",
        }}
      />

      {/* ── Echo rings: the orbit's rings continued past their own edge ── */}
      <div className="absolute left-[var(--ox)] top-[var(--oy)]">
        {[
          { d: "var(--r1)", dash: false, a: 0.055 },
          { d: "var(--r2)", dash: true, a: 0.07 },
          { d: "var(--r3)", dash: false, a: 0.04 },
        ].map((r) => (
          <div
            key={r.d}
            className="absolute rounded-full"
            style={{
              width: r.d,
              height: r.d,
              marginLeft: `calc(${r.d} / -2)`,
              marginTop: `calc(${r.d} / -2)`,
              border: `1px ${r.dash ? "dashed" : "solid"} rgba(20,24,43,${r.a})`,
            }}
          />
        ))}
      </div>

      {/* ── Structural hairlines, ticked like a drawing sheet ──── */}
      <div className="absolute inset-y-0 left-[var(--gutter)] hidden w-px lg:block"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(20,24,43,0.09) 18%, rgba(20,24,43,0.09) 74%, transparent 96%)",
        }}
      />
      <div className="absolute inset-y-0 left-1/2 hidden w-px lg:block"
        style={{
          background:
            "linear-gradient(180deg, transparent 6%, rgba(20,24,43,0.055) 30%, rgba(20,24,43,0.055) 68%, transparent 92%)",
        }}
      />

      {/* ── Registration crosshairs ────────────────────────────── */}
      {[
        { left: "var(--gutter)", top: "20%", flame: false },
        { left: "50%", top: "13%", flame: true },
        { left: "50%", top: "70%", flame: false },
        { left: "13%", top: "78%", flame: false },
        { left: "93%", top: "24%", flame: true },
      ].map((c, i) => (
        <svg
          key={i}
          className="absolute hidden lg:block"
          width="9"
          height="9"
          viewBox="0 0 9 9"
          style={{ left: c.left, top: c.top, marginLeft: -4.5, marginTop: -4.5 }}
        >
          <path
            d="M4.5 0v9M0 4.5h9"
            stroke={c.flame ? "rgba(244,96,11,0.5)" : "rgba(20,24,43,0.22)"}
            strokeWidth="1"
          />
        </svg>
      ))}

      {/* ── Settle back to paper so the service index stays clean ── */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.86) 58%, #ffffff 100%)",
        }}
      />
    </div>
  );
}

import { Layers, Rocket, ShieldCheck, Users } from "lucide-react";
import Reveal from "@/components/Reveal";

const PROOF = [
  { Icon: Rocket, title: "End-to-End Development", body: "From idea to deployment" },
  { Icon: Layers, title: "Modern Tech Stack", body: "Scalable & future-ready solutions" },
  { Icon: ShieldCheck, title: "Production-Ready", body: "Secure, reliable & high performance" },
  { Icon: Users, title: "Diverse Domains", body: "Across web, mobile & e-commerce" },
];

export default function HeroBand() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-[linear-gradient(176deg,#ffffff_0%,#f5f8ff_42%,#eef3fd_100%)] pt-[calc(var(--nav-h)+2.75rem)] pb-9 md:pb-11">
      {/* Decoration only — never announced, never interactive. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,122,24,0.55),rgba(255,122,24,0)_68%)] blur-2xl" />
        <div className="absolute -right-24 -bottom-32 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(244,96,11,0.42),rgba(244,96,11,0)_70%)] blur-2xl" />
        <div
          className="absolute top-12 right-[4%] hidden h-28 w-44 opacity-45 lg:block"
          style={{
            backgroundImage: "radial-gradient(circle, var(--color-ink-3) 1.1px, transparent 1.1px)",
            backgroundSize: "13px 13px",
          }}
        />
      </div>

      <div style={{ paddingInline: "var(--gutter)" }}>
        <Reveal className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-[0.8125rem] font-semibold text-flame shadow-[0_6px_18px_-10px_rgba(20,24,43,0.35)]">
            <Layers className="h-4 w-4" strokeWidth={2} aria-hidden />
            Our IT Projects
          </p>

          <h1 className="mx-auto mt-6 max-w-[24ch] font-[family-name:var(--font-display)] text-[clamp(2.25rem,6.4vw,4.5rem)] leading-[1.03] font-extrabold tracking-[-0.035em] text-ink">
            Many More, and{" "}
            <span className="relative whitespace-nowrap text-flame">
              Much Bigger.
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.1em] left-0 h-[0.2em] w-full text-flame-2"
              >
                <path
                  d="M3 8.4C58 3.2 128 1.8 297 4.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ink-2">
            Built and delivered beyond the ones shown here.
          </p>
        </Reveal>

        <Reveal
          stagger="[data-proof]"
          delay={0.12}
          className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROOF.map(({ Icon, title, body }, i) => (
            <div
              key={title}
              data-proof
              /* Hairline between items on wide screens only; stacked, a rule
                 under each one reads as a list of separators. */
              className={`flex items-center gap-3 px-1 lg:justify-center ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-flame">
                <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />
              </span>
              <span className="text-left">
                <span className="block text-[0.9375rem] font-bold tracking-tight text-ink">{title}</span>
                <span className="block text-[0.8125rem] leading-snug text-ink-3">{body}</span>
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

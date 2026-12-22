import { CLIENTS } from "@/lib/clients";

/**
 * Brands we have worked with, as equal tiles.
 *
 * A centred flex wrap rather than a grid, so whatever the count, a short last
 * row sits in the middle instead of leaving empty cells at the end. Logos
 * keep their own colours.
 */
export default function LogoWall() {
  return (
    <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
      {CLIENTS.map((c) => (
        <li
          key={c.name}
          title={c.name}
          className="group flex aspect-[3/2] w-[calc((100%-1.25rem)/3)] items-center justify-center rounded-xl border border-line bg-paper p-3 transition-[border-color,box-shadow] duration-300 hover:border-ink/20 hover:shadow-[0_14px_30px_-20px_rgba(20,24,43,0.45)] sm:w-[calc((100%-2.25rem)/4)] sm:p-5 lg:w-[calc((100%-3.75rem)/6)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.logo}
            alt={c.name}
            loading="lazy"
            className={`${
              c.fit === "tall" ? "max-h-[78%] max-w-[70%]" : c.fit === "wide" ? "max-h-[50%] max-w-[90%]" : "max-h-[58%] max-w-[82%]"
            } object-contain transition-transform duration-500 group-hover:scale-[1.06]`}
          />
        </li>
      ))}
    </ul>
  );
}

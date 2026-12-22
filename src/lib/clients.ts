/**
 * Brands on the results page's logo wall.
 *
 * Only brands we hold a real logo for are listed. To add one, drop a
 * transparent PNG or SVG into public/clients and add a line here.
 */

export type Client = {
  name: string;
  logo: string;
  /** Square marks read small beside wide wordmarks; "tall" gives them more height. */
  fit?: "tall" | "wide";
};

export const CLIENTS: Client[] = [
  { name: "Thomas Cook", logo: "/clients/thomas-cook.webp" },
  { name: "Travel Bellz", logo: "/clients/travel-bellz.webp" },
  { name: "BNI Sangam", logo: "/clients/bni-sangam.webp" },
  { name: "Sigma", logo: "/clients/sigma.webp" },
  { name: "Candron Energy", logo: "/clients/candron.webp" },
  { name: "Helbrede Nutraherbs", logo: "/clients/helbrede-nutraherbs.webp" },
  { name: "Kenko Healthcare", logo: "/clients/kenko.webp", fit: "tall" },
  { name: "B2B Store", logo: "/clients/b2b-store.webp", fit: "tall" },
  { name: "Fabrizo Fashion", logo: "/clients/fabrizo.webp", fit: "tall" },
  { name: "AdWheeler", logo: "/clients/adwheeler.webp", fit: "tall" },
  { name: "Happiness Centre", logo: "/clients/happiness-centre.webp", fit: "tall" },
  { name: "Vedamrit Herbal", logo: "/clients/vedamrit.webp", fit: "tall" },
  { name: "Bare Root Nutrition", logo: "/clients/brn.webp" },
  { name: "Himbridge", logo: "/clients/himbridge.svg", fit: "wide" },
  { name: "Abhi Institute of Hotel Management", logo: "/clients/abhi-institute.webp", fit: "wide" },
  { name: "Oaklen Furniture", logo: "/clients/oaklen.webp", fit: "wide" },
  { name: "FemZou", logo: "/clients/femzou.webp", fit: "wide" },
];

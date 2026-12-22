/**
 * Video work shown on the results page, played one at a time on a single stage.
 *
 * Files live in public/videos, re-encoded from the delivered masters by
 * scripts/encode-showreel.py (long side 1280, faststart) with a poster frame
 * beside each one. Nothing loads until it is chosen, and nothing autoplays on scroll: a
 * gallery that starts fourteen videos at once is unusable and expensive.
 */

export type Clip = {
  /** Basename in public/videos, without extension. */
  file: string;
  client: string;
  title: string;
  seconds: number;
  /** 9:16 unless stated. Two of these were cut for widescreen. */
  vertical: boolean;
  category: Category;
  /** Two or three words each on the craft in the cut. */
  craft: string[];
};

export const CATEGORIES = ["Brand & product", "Motion & explainers", "Travel", "Events"] as const;
export type Category = (typeof CATEGORIES)[number];

export const SHOWREEL: Clip[] = [
  { file: "editingos-kinetic-demo", client: "Editing OS", title: "Kinetic promo, one prompt", seconds: 20, vertical: true, category: "Motion & explainers", craft: ["Kinetic type", "Motion graphics"] },
  { file: "editingos-documentary-demo-16x9", client: "Editing OS", title: "Documentary cut, researched and narrated", seconds: 60, vertical: false, category: "Motion & explainers", craft: ["Researched script", "Voice-over", "Archive edit"] },
  { file: "adwheeler-client-3d-film-37s", client: "AdWheeler", title: "Client 3D film", seconds: 37, vertical: false, category: "Brand & product", craft: ["3D", "Brand film"] },
  { file: "adwheeler-anime-documentary-60s-social", client: "AdWheeler", title: "Anime documentary, cut for social", seconds: 57, vertical: true, category: "Motion & explainers", craft: ["Animation", "Voice-over"] },
  { file: "adwheeler-red-light-countdown-9x16", client: "AdWheeler", title: "Red-light countdown", seconds: 34, vertical: true, category: "Motion & explainers", craft: ["Motion graphics", "Countdown"] },
  { file: "fabrizo-naruto-v2-kurama-nine-tails", client: "Fabrizo Fashion", title: "Naruto drop — Kurama, Nine Tails", seconds: 14, vertical: true, category: "Brand & product", craft: ["3D product", "Beat sync"] },
  { file: "fabrizo-naruto-v4-choose-your-side", client: "Fabrizo Fashion", title: "Naruto drop — choose your side", seconds: 16, vertical: true, category: "Brand & product", craft: ["3D product", "Beat sync"] },
  { file: "b2bstore-factory-4-moq-bhaari-shabd", client: "B2B Store", title: "Factory floor — MOQ, bhaari shabd", seconds: 63, vertical: true, category: "Brand & product", craft: ["Factory shoot", "Tracked graphics"] },
  { file: "eagle-freight-dive-onetake-9x16", client: "Eagle Freight", title: "The dive, one take", seconds: 45, vertical: true, category: "Motion & explainers", craft: ["One-take camera", "Motion graphics"] },
  { file: "gsa-empty-your-glovebox-kinetic-9x16", client: "GSA", title: "Empty your glovebox", seconds: 40, vertical: true, category: "Motion & explainers", craft: ["Kinetic type", "Explainer"] },
  { file: "travelbellz-december-asia-reel", client: "TravelBellz", title: "December in Asia", seconds: 38, vertical: true, category: "Travel", craft: ["Travel montage", "Beat sync"] },
  { file: "travelbellz-srilanka-newyear-reel", client: "TravelBellz", title: "Sri Lanka, New Year", seconds: 45, vertical: true, category: "Travel", craft: ["Travel montage", "Offer reel"] },
  { file: "istanbul-bosphorus-dinner-cruise-show-genz-reel", client: "Istanbul Bosphorus Cruise", title: "Dinner cruise show, cut for Gen Z", seconds: 120, vertical: true, category: "Travel", craft: ["Travel", "Gen Z cut"] },
  { file: "bni-sangam-weekly-meeting-highlights-04-dec-2026", client: "BNI Sangam", title: "Weekly meeting highlights", seconds: 96, vertical: true, category: "Events", craft: ["Event highlights", "Cinematic"] },
];

export const clipCount = SHOWREEL.length;
export const clientCount = new Set(SHOWREEL.map((c) => c.client)).size;

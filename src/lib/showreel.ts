/**
 * Video work shown on the results page.
 *
 * Files live in public/videos, re-encoded from the delivered masters by
 * scripts/encode-showreel.py (long side 1280, faststart) with a poster frame
 * beside each one. Clips are lazy and never autoplay: a gallery that starts
 * fourteen videos on scroll is unusable and expensive.
 */

export type Clip = {
  /** Basename in public/videos, without extension. */
  file: string;
  client: string;
  title: string;
  seconds: number;
  /** 9:16 unless stated. Two of these were cut for widescreen. */
  vertical: boolean;
};

export const SHOWREEL: Clip[] = [
  { file: "editingos-kinetic-demo", client: "Editing OS", title: "Kinetic promo, one prompt", seconds: 20, vertical: true },
  { file: "editingos-documentary-demo-16x9", client: "Editing OS", title: "Documentary cut, researched and narrated", seconds: 60, vertical: false },
  { file: "adwheeler-client-3d-film-37s", client: "AdWheeler", title: "Client 3D film", seconds: 37, vertical: false },
  { file: "adwheeler-anime-documentary-60s-social", client: "AdWheeler", title: "Anime documentary, cut for social", seconds: 57, vertical: true },
  { file: "adwheeler-red-light-countdown-9x16", client: "AdWheeler", title: "Red-light countdown", seconds: 34, vertical: true },
  { file: "fabrizo-naruto-v2-kurama-nine-tails", client: "Fabrizo Fashion", title: "Naruto drop — Kurama, Nine Tails", seconds: 14, vertical: true },
  { file: "fabrizo-naruto-v4-choose-your-side", client: "Fabrizo Fashion", title: "Naruto drop — choose your side", seconds: 16, vertical: true },
  { file: "b2bstore-factory-4-moq-bhaari-shabd", client: "B2B Store", title: "Factory floor — MOQ, bhaari shabd", seconds: 63, vertical: true },
  { file: "eagle-freight-dive-onetake-9x16", client: "Eagle Freight", title: "The dive, one take", seconds: 45, vertical: true },
  { file: "gsa-empty-your-glovebox-kinetic-9x16", client: "GSA", title: "Empty your glovebox", seconds: 40, vertical: true },
  { file: "travelbellz-december-asia-reel", client: "TravelBellz", title: "December in Asia", seconds: 38, vertical: true },
  { file: "travelbellz-srilanka-newyear-reel", client: "TravelBellz", title: "Sri Lanka, New Year", seconds: 45, vertical: true },
  { file: "istanbul-bosphorus-dinner-cruise-show-genz-reel", client: "Istanbul Bosphorus Cruise", title: "Dinner cruise show, cut for Gen Z", seconds: 120, vertical: true },
  { file: "bni-sangam-weekly-meeting-highlights-04-dec-2026", client: "BNI Sangam", title: "Weekly meeting highlights", seconds: 96, vertical: true },
];

export const clipCount = SHOWREEL.length;
export const clientCount = new Set(SHOWREEL.map((c) => c.client)).size;

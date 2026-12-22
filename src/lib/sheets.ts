/**
 * Google Sheets systems shown on the results page: CRMs, outreach trackers
 * and live dashboards built for clients.
 *
 * Screenshots are the live sheets, unedited apart from blurring: account
 * avatars, and prospects' personal names on outreach lists (the people on a
 * prospect list never agreed to be on our website). Every fact below is read
 * off the screenshot it sits under.
 */

export type SheetWork = {
  slug: string;
  client: string;
  kind: string;
  src: string;
  width: number;
  height: number;
  facts: string[];
};

export const SHEETS: SheetWork[] = [
  {
    slug: "travel-bellz",
    client: "Travel Bellz",
    kind: "Leads CRM with a live dashboard",
    src: "/results/sheets/travel-bellz-crm.webp",
    width: 1600,
    height: 835,
    facts: ["172 leads tracked", "99% contacted", "Charts update themselves"],
  },
  {
    slug: "mondato",
    client: "Mondato",
    kind: "Real-estate CRM and command centre",
    src: "/results/sheets/mondato-crm.webp",
    width: 1600,
    height: 885,
    facts: ["256 leads", "₹71.9 Cr pipeline", "10+ linked tabs"],
  },
  {
    slug: "candron",
    client: "Candron Energy",
    kind: "Canada B2B outreach tracker",
    src: "/results/sheets/candron-outreach.webp",
    width: 1600,
    height: 870,
    facts: ["373 prospects", "371 emails found", "7 buyer personas"],
  },
  {
    slug: "adwheeler",
    client: "AdWheeler",
    kind: "Tricity B2B outreach tracker",
    src: "/results/sheets/adwheeler-outreach.webp",
    width: 1600,
    height: 893,
    facts: ["Prospects by persona", "Touch log", "Message sequences"],
  },
];

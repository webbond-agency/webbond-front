/**
 * Client results shown as "from → to" in the results block.
 *
 * To add a client: add an entry here and its texts under "Results.items.<key>"
 * in src/messages/{uk,en,da,ru}.json. Every row reads left to right:
 *   before → after       from: "before", to: "after"
 *   visits → orders      from: "visits", to: "orders"
 * A client can have both, one row each. Real figures only, with their source in
 * the texts. Money a client earned is never shown.
 */
export type FigureLabel = "before" | "after" | "visits" | "orders" | "people" | "toBooking";

export type ResultRow = {
  /** Key of the row's own caption under "Results.rows"; leave out when the case has one row. */
  caption?: "ads" | "google" | "googleClicks" | "googlePlace" | "allVisits";
  from: { label: FigureLabel; value: number };
  to: { label: FigureLabel; value: number };
};

export type ClientResult = {
  key: "zuhvala" | "nbyg" | "yuliia";
  name: string;
  url: string;
  rows: ResultRow[];
};

export const RESULTS: ClientResult[] = [
  {
    // The shop's own database, 3–20 December 2026, test orders not counted.
    key: "zuhvala",
    name: "Zuhvala",
    url: "https://zuhvala.com/",
    rows: [
      { caption: "google", from: { label: "visits", value: 925 }, to: { label: "orders", value: 25 } },
      { caption: "ads", from: { label: "visits", value: 5198 }, to: { label: "orders", value: 31 } },
    ],
  },
  {
    // Google Search Console, 6 months compared with the 6 months before.
    key: "nbyg",
    name: "N-byg",
    url: "https://n-byg.dk/",
    rows: [
      { caption: "googleClicks", from: { label: "before", value: 667 }, to: { label: "after", value: 1170 } },
      { caption: "googlePlace", from: { label: "before", value: 45.1 }, to: { label: "after", value: 31.7 } },
    ],
  },
  {
    // Google Analytics, 28 November – 25 December 2026: users, and users who clicked through to booking.
    key: "yuliia",
    name: "Studio Photo Yuliia",
    url: "https://www.studiophoto-yuliia.fr/",
    rows: [{ caption: "allVisits", from: { label: "people", value: 1527 }, to: { label: "toBooking", value: 463 } }],
  },
];

/** Where the forum button leads. Change it to the forum website when ticket sales open. */
export const FORUM_URL = "https://www.instagram.com/momentbusinessforum/";

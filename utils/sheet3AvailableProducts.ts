/** Google Sheet3 — LW available products */
export const SHEET3_ID = "1IzOLNNurfR2o1aZz0n359t4D1-uWNGr_UTSK4aHNNYM";
export const SHEET3_GID = "727525462";
export const SHEET3_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET3_ID}/gviz/tq?tqx=out:csv&gid=${SHEET3_GID}`;

export const PER_CATEGORY_COUNT = 2;
/** Cap how many products appear in the Top Selling slider */
export const MAX_TOP_SELLING_PRODUCTS = 10;
/** Cache / revalidate once per day */
export const SHEET_SYNC_REVALIDATE_SECONDS = 60 * 60 * 24;

export type SheetProductRow = {
  brand: string;
  category: string;
  name: string;
  quantity: string;
  mrp: number;
  website: string;
  shopify: string;
  inStore: string;
  link: string;
  handle: string;
};

const parseCsvLine = (line: string): string[] => {
  const cells: string[] = [];
  let cur = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }
    if (ch === "," && !inQuotes) {
      cells.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  cells.push(cur.trim());
  return cells;
};

export const parseSheetCsv = (csv: string): SheetProductRow[] => {
  const lines = csv
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .filter((l) => l.trim().length > 0);

  if (lines.length < 2) return [];

  const rows: SheetProductRow[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i]);
    const brand = cells[0] || "";
    const category = cells[1] || "";
    const name = cells[2] || "";
    const quantity = cells[3] || "";
    const mrpRaw = cells[4] || "";
    const website = (cells[5] || "").toLowerCase();
    const shopify = cells[6] || "";
    const inStore = cells[7] || "";
    const linksCol = cells[8] || "";

    const linkCandidate = [linksCol, shopify].find((v) =>
      /^https?:\/\//i.test(v.trim())
    );
    if (!linkCandidate) continue;
    if (website !== "yes") continue;
    if (!brand || !name || !category) continue;

    const link = linkCandidate.trim();
    const handle = getShopifyHandle(link);
    if (!handle) continue;

    const mrp = Number(String(mrpRaw).replace(/[^\d.]/g, "")) || 0;

    rows.push({
      brand,
      category: category.trim(),
      name: name.trim(),
      quantity,
      mrp,
      website,
      shopify,
      inStore,
      link,
      handle,
    });
  }

  return rows;
};

export const getShopifyHandle = (url?: string): string => {
  if (!url) return "";
  const part = url.split("/products/")[1] || "";
  return part.split("?")[0].replace(/\/$/, "").toLowerCase();
};

/** Stable date key in IST so picks change once per calendar day in India */
export const getIndiaDateSeed = (date = new Date()): string => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
};

export const hashString = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const mulberry32 = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const shuffle = <T,>(arr: T[], rand: () => number): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/**
 * Pick up to `perCategory` random products from each category.
 * Selection is stable for a given `dateSeed` (daily).
 */
export const pickTwoPerCategory = (
  rows: SheetProductRow[],
  perCategory = PER_CATEGORY_COUNT,
  dateSeed = getIndiaDateSeed()
): SheetProductRow[] => {
  const byCategory = new Map<string, SheetProductRow[]>();

  for (const row of rows) {
    const key = row.category.toLowerCase();
    if (!byCategory.has(key)) byCategory.set(key, []);
    byCategory.get(key)!.push(row);
  }

  const picked: SheetProductRow[] = [];
  const categories = Array.from(byCategory.keys()).sort();

  for (const cat of categories) {
    const list = byCategory.get(cat) || [];
    const rand = mulberry32(hashString(`${dateSeed}:${cat}`));
    const shuffled = shuffle(list, rand);
    picked.push(...shuffled.slice(0, Math.min(perCategory, shuffled.length)));
  }

  // Mild shuffle of final list (still daily-stable)
  return shuffle(picked, mulberry32(hashString(`${dateSeed}:final`)));
};

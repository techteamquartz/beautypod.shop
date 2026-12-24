import { NextResponse } from "next/server";
import {
  SHEET3_CSV_URL,
  SHEET_SYNC_REVALIDATE_SECONDS,
  parseSheetCsv,
  getIndiaDateSeed,
  getShopifyHandle,
  PER_CATEGORY_COUNT,
  MAX_TOP_SELLING_PRODUCTS,
  type SheetProductRow,
  hashString,
  mulberry32,
  shuffle,
} from "@/utils/sheet3AvailableProducts";

export const revalidate = SHEET_SYNC_REVALIDATE_SECONDS;

const BACKEND =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "https://backend.leafwater.in:8001";

type EnrichedProduct = {
  _id: string;
  name: string;
  retailPrice: number;
  discount?: { value?: number };
  images: { url: string }[];
  shopifyUrl: string;
  category?: string;
  brand?: string;
  fromSheet: true;
};

const firstImageUrl = (product: any): string | null => {
  const images = product?.images;
  if (!Array.isArray(images)) return null;
  for (const img of images) {
    const url =
      typeof img === "string" ? img : img?.url || img?.src || img?.secure_url;
    if (typeof url === "string" && url.trim()) {
      return url.trim().replace(/^http:\/\//i, "https://");
    }
  }
  return null;
};

const fetchShopifyImage = async (handle: string): Promise<string | null> => {
  try {
    const res = await fetch(
      `https://shop.leafwater.in/products/${encodeURIComponent(handle)}.json`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: SHEET_SYNC_REVALIDATE_SECONDS },
      }
    );
    if (!res.ok) return null;
    const json = await res.json();
    const src =
      json?.product?.image?.src || json?.product?.images?.[0]?.src || null;
    return typeof src === "string" && src.trim() ? src.trim() : null;
  } catch {
    return null;
  }
};

const searchBackend = async (search: string): Promise<any[]> => {
  try {
    const params = new URLSearchParams({
      page: "1",
      limit: "12",
      hasBrand: "false",
      isShopifyAvailable: "true",
      search,
    });
    const res = await fetch(
      `${BACKEND}/product/fetch-by-filter?${params.toString()}`,
      { next: { revalidate: SHEET_SYNC_REVALIDATE_SECONDS } }
    );
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.[0]?.products || [];
  } catch {
    return [];
  }
};

const enrichFromBackend = async (
  row: SheetProductRow
): Promise<EnrichedProduct | null> => {
  const { name, handle, link, mrp, category, brand } = row;

  // Parallel: backend search + Shopify image (guarantees a visual when product exists on shop)
  const cleanName = name.replace(/\s*\([^)]*\)\s*/g, " ").trim();
  const [list, shopifyImage] = await Promise.all([
    searchBackend(cleanName || name),
    fetchShopifyImage(handle),
  ]);

  const match =
    list.find(
      (p) =>
        p?.isShopifyAvailable && getShopifyHandle(p?.shopifyUrl) === handle
    ) ||
    list.find(
      (p) =>
        p?.isShopifyAvailable &&
        typeof p?.shopifyUrl === "string" &&
        p.shopifyUrl.toLowerCase().includes(handle)
    ) ||
    null;

  const imageUrl = firstImageUrl(match) || shopifyImage;
  if (!imageUrl) return null;

  return {
    _id: match?._id || handle,
    name: match?.name || name,
    retailPrice: match?.retailPrice ?? mrp,
    discount: match?.discount || { value: 0 },
    images: [{ url: imageUrl }],
    shopifyUrl: match?.shopifyUrl || link,
    category,
    brand,
    fromSheet: true,
  };
};

const pickEnrichedTwoPerCategory = async (
  rows: SheetProductRow[],
  dateSeed: string
): Promise<EnrichedProduct[]> => {
  const byCategory = new Map<string, SheetProductRow[]>();
  for (const row of rows) {
    const key = row.category.toLowerCase();
    if (!byCategory.has(key)) byCategory.set(key, []);
    byCategory.get(key)!.push(row);
  }

  const categories = Array.from(byCategory.keys()).sort();

  const perCategoryResults = await Promise.all(
    categories.map(async (cat) => {
      const rand = mulberry32(hashString(`${dateSeed}:${cat}`));
      const shuffled = shuffle(byCategory.get(cat) || [], rand);
      const out: EnrichedProduct[] = [];

      // Try enough candidates to fill 2 with images
      for (const row of shuffled) {
        if (out.length >= PER_CATEGORY_COUNT) break;
        const enriched = await enrichFromBackend(row);
        if (enriched) out.push(enriched);
      }
      return out;
    })
  );

  const picked = perCategoryResults.flat();
  return shuffle(picked, mulberry32(hashString(`${dateSeed}:final`)));
};

export async function GET() {
  try {
    const sheetRes = await fetch(SHEET3_CSV_URL, {
      next: { revalidate: SHEET_SYNC_REVALIDATE_SECONDS },
    });
    if (!sheetRes.ok) {
      return NextResponse.json(
        { error: "Failed to fetch Google Sheet", status: sheetRes.status },
        { status: 502 }
      );
    }

    const csv = await sheetRes.text();
    const rows = parseSheetCsv(csv);
    const dateSeed = getIndiaDateSeed();
    const products = (await pickEnrichedTwoPerCategory(rows, dateSeed)).slice(
      0,
      MAX_TOP_SELLING_PRODUCTS
    );

    return NextResponse.json(
      {
        dateSeed,
        perCategory: PER_CATEGORY_COUNT,
        maxProducts: MAX_TOP_SELLING_PRODUCTS,
        totalFromSheet: rows.length,
        selectedCount: products.length,
        products,
      },
      {
        headers: {
          "Cache-Control": `s-maxage=${SHEET_SYNC_REVALIDATE_SECONDS}, stale-while-revalidate`,
        },
      }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Sheet sync failed" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { kitBundles } from "@/utils/kits";
import { shopfyLink } from "@/utils/constants";

export const revalidate = 600;

/** Lists the kits that are live on the shop, so visitors never reach a missing page. */
export async function GET() {
  const live = await Promise.all(
    kitBundles.map(async (kit) => {
      try {
        const res = await fetch(`${shopfyLink}/products/${kit.handle}.js`, {
          next: { revalidate: 600 },
          signal: AbortSignal.timeout(8000),
        });
        return res.ok && (await res.json())?.available ? kit.id : null;
      } catch {
        return null;
      }
    })
  );
  return NextResponse.json({ live: live.filter(Boolean) });
}

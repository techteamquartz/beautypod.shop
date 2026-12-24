import { shopfyLink } from "@/utils/constants";

type IndexProduct = {
  _id: string;
  name: string;
  retailPrice?: number;
  discount?: { value?: number };
  shopifyUrl?: string;
  isShopifyAvailable?: boolean;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://backend.leafwater.in:8001";

/** Reads the same product list the page uses. Shows nothing if it is unavailable. */
async function getProducts(): Promise<IndexProduct[]> {
  try {
    const res = await fetch(
      `${API_URL}/product/fetch-by-filter?page=1&limit=50&hasBrand=false&isShopifyAvailable=true`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return [];
    const json = await res.json();
    const products: IndexProduct[] = json?.data?.[0]?.products ?? [];
    return products.filter(
      (product) =>
        product?.name && product.isShopifyAvailable && product.shopifyUrl
    );
  } catch {
    return [];
  }
}

function salePrice({ retailPrice, discount }: IndexProduct) {
  if (!retailPrice) return null;
  return Math.round(retailPrice * (1 - (discount?.value || 0) / 100));
}

const ProductIndex = async () => {
  const products = await getProducts();
  if (!products.length) return null;

  return (
    <section className="bg-[#F5F5F5] py-10" aria-labelledby="product-index">
      <div className="container mx-auto px-4">
        <h2 id="product-index" className="mb-5 text-2xl text-[#2b614f]">
          Skincare products at BeautyPod
        </h2>
        <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const price = salePrice(product);
            return (
              <li key={product._id} className="text-gray-700">
                <a
                  href={product.shopifyUrl}
                  className="hover:text-[#2b614f] hover:underline"
                >
                  {product.name}
                </a>
                {price ? ` – ₹${price}` : ""}
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-sm">
          <a href={shopfyLink} className="text-[#2b614f] underline">
            See the full online shop
          </a>
        </p>
      </div>
    </section>
  );
};

export default ProductIndex;

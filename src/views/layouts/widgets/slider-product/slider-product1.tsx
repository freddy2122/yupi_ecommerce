"use client";

import React, { useEffect, useMemo, useState } from "react";
import Slider from "react-slick";
import { Skeleton } from "../../../../common/skeleton";
import { fetchAllProducts, fetchProductsByCategory } from "../../../../services/apiService";
import ProductCardTailwind from "../Product-Box/ProductCardTailwind";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SliderArrow = ({ direction, onClick }: { direction: "prev" | "next"; onClick?: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === "next" ? "Next" : "Previous"}
    className={`absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/95 p-2 text-neutral-900 shadow-sm ring-1 ring-black/10 transition hover:bg-white active:scale-95 ${direction === "next" ? "right-2" : "left-2"
      }`}
  >
    {direction === "next" ? (
      <ChevronRight className="h-5 w-5" aria-hidden="true" />
    ) : (
      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
    )}
  </button>
);

const BASE_SLIDES_TO_SHOW = 4;

type ProductBox1Props = {
  hoverEffect: unknown;
  category?: string;
};

function mapApiProductToProductType(apiProduct: Record<string, unknown>) {
  const basePrice = Number(apiProduct["price"] ?? 0);
  const rawDiscount = apiProduct["discount"];
  const discount = typeof rawDiscount === "number" ? rawDiscount : typeof rawDiscount === "string" ? Number(rawDiscount) : undefined;
  const rawPriceAfterDiscount = apiProduct["priceAfterDiscount"];
  const priceAfterDiscount =
    typeof rawPriceAfterDiscount === "number"
      ? rawPriceAfterDiscount
      : typeof rawPriceAfterDiscount === "string"
        ? Number(rawPriceAfterDiscount)
        : undefined;

  const id = typeof apiProduct["_id"] === "string" ? apiProduct["_id"] : typeof apiProduct["id"] === "string" ? apiProduct["id"] : "";
  const title = typeof apiProduct["title"] === "string" ? apiProduct["title"] : "";
  const imgCover = typeof apiProduct["imgCover"] === "string" ? apiProduct["imgCover"] : "";

  const rawImages = apiProduct["images"];
  const images = Array.isArray(rawImages) ? rawImages : [];
  const extraImages = images.map((img) => {
    if (typeof img === "string") return { src: img };
    if (typeof img === "object" && img !== null && "src" in img) return { src: (img as any).src };
    return null;
  }).filter((img): img is { src: string } => img !== null);

  return {
    id,
    title,
    new: Boolean(apiProduct["new"] ?? apiProduct["isFeatured"] ?? false),
    sale: Boolean(apiProduct["sale"] ?? apiProduct["isOnSale"] ?? false),
    price: basePrice,
    discount:
      typeof discount === "number" && Number.isFinite(discount)
        ? discount
        : typeof priceAfterDiscount === "number" && Number.isFinite(priceAfterDiscount) && basePrice
          ? Math.round(100 - (priceAfterDiscount / basePrice) * 100)
          : 0,
    stock: Number(apiProduct["quantity"] ?? apiProduct["stock"] ?? 0),
    images: [
      ...(imgCover ? [{ src: imgCover }] : []),
      ...extraImages,
    ],
    layout: "grid",
    addCart: () => { },
    addWish: () => { },
    // hoverEffect: "",
    item: apiProduct,
    type: [],
  };
}

const ProductBox1: React.FC<ProductBox1Props> = (props) => {
  const { category } = props;
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<unknown[]>([]);

  const dedupedProducts = useMemo(() => {
    const map = new Map<string, unknown>();
    for (const item of products) {
      const obj = item as any;
      const key = String(obj?._id ?? obj?.id ?? "");
      if (!key) continue;
      if (!map.has(key)) map.set(key, item);
    }
    return Array.from(map.values());
  }, [products]);

  const sliderSettings = useMemo(() => {
    const count = dedupedProducts.length;
    // Enforce static slidesToShow to prevent single item from stretching
    const slidesToShow = BASE_SLIDES_TO_SHOW;
    // Only enable infinite loop if we have more items than displayed
    const infinite = count > slidesToShow;

    return {
      arrows: true,
      dots: false,
      infinite,
      speed: 350,
      slidesToShow,
      slidesToScroll: 1,
      autoplay: infinite, // Only autoplay if infinite
      autoplaySpeed: 2500,
      pauseOnHover: true,
      prevArrow: <SliderArrow direction="prev" />,
      nextArrow: <SliderArrow direction="next" />,
      responsive: [
        {
          breakpoint: 1400,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: count > 3,
            autoplay: count > 3,
          },
        },
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: count > 3,
            autoplay: count > 3,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
            infinite: count > 2,
            autoplay: count > 2,
          },
        },
        {
          breakpoint: 520,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: count > 1,
            autoplay: count > 1,
          },
        },
      ],
    };
  }, [dedupedProducts.length]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const normalized = (category || "").trim().toUpperCase();
        const list = !normalized || normalized === "ALL" ? await fetchAllProducts() : await fetchProductsByCategory(normalized);
        setProducts(Array.isArray(list) ? (list as unknown[]) : []);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [category]);

  return (
    <section className="bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl">
              {category && category.toUpperCase() !== "ALL" ? category : "Special Products"}
            </h2>
            <p className="mt-1 text-sm font-medium text-neutral-600">Produits filtrés par catégorie.</p>
          </div>
        </div>

        <div className="rounded-2xl bg-neutral-50 p-3 ring-1 ring-black/5 sm:p-4">
          {loading || dedupedProducts.length === 0 ? (
            <Skeleton />
          ) : (
            <Slider {...sliderSettings} className="relative">
              {dedupedProducts.map((itm, i) => {
                const mappedProduct = mapApiProductToProductType(itm as unknown as Record<string, unknown>);
                return (
                  <div key={mappedProduct.id || i} className="px-2 py-2">
                    <ProductCardTailwind product={mappedProduct} />
                  </div>
                );
              })}
            </Slider>
          )}
        </div>
      </div>
    </section>
  );
};
export default ProductBox1;
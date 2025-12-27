"use client";

import React, { useEffect, useState } from "react";
import ProductBox2, { type ProductType } from "../Product-Box/productbox2";
import Slider from "react-slick";
import { CartContext } from "../../../../helpers/cart/cart.context";
import { WishlistContext } from "../../../../helpers/wishlist/wish.context";
import { Skeleton } from "../../../../common/skeleton";
import { fetchSpecialProducts, resolveImageSrc, type Product } from "../../../../services/apiService";
import { ChevronLeft, ChevronRight } from "lucide-react";

const SliderArrow = ({ direction, onClick }: { direction: "prev" | "next"; onClick?: () => void }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "next" ? "Next" : "Previous"}
      className={`absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/95 p-2 text-neutral-900 shadow-sm ring-1 ring-black/10 transition hover:bg-white active:scale-95 ${direction === "next" ? "right-2" : "left-2"
        }`}
    >
      <span className="sr-only">{direction === "next" ? "Next" : "Previous"}</span>
      {direction === "next" ? (
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      ) : (
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
};



type TabProductProps = {
  effect?: unknown;
};

const toProductBoxItem = (product: Product): ProductType => {
  const firstImage = product.images?.[0];
  const rawImgCover = product.imgCover || (typeof firstImage === 'string' ? firstImage : firstImage?.src);
  const imgCover = resolveImageSrc(rawImgCover);

  const images = (product.images ?? []).map((img) =>
    resolveImageSrc(typeof img === 'string' ? img : img.src)
  );
  const priceAfterDiscount = typeof product.sale_price === "number" ? product.sale_price : null;

  return {
    _id: product._id,
    id: product.id,
    title: product.title,
    imgCover,
    images,
    description: product.description,
    price: product.price,
    priceAfterDiscount,
    quantity: product.stock,
    sold: 0,
    category: product.category,
    subcategory: "",
    brand: product.brand,
    variants: (product.variants ?? []).map((v) => ({
      color: v.color,
      size: v.size,
      _id: v.id,
      id: v.id,
    })),
    isFeatured: product.new,
    isOnSale: product.sale,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
    __v: 0,
    reviews: [],
  };
};

const TabProduct: React.FC<TabProductProps> = (props) => {
  void props;
  const { addToWish } = React.useContext(WishlistContext);
  const { addToCart } = React.useContext(CartContext);

  const [activeTab, setActiveTab] = useState<string>("new");
  const [newProducts, setNewProducts] = useState<ProductType[]>([]);
  const [saleProducts, setSaleProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch new products
      const newProductsData = await fetchSpecialProducts({ new: true });
      setNewProducts(
        Array.isArray(newProductsData)
          ? newProductsData.map(toProductBoxItem)
          : []
      );

      // Fetch sale products
      const saleProductsData = await fetchSpecialProducts({ sale: true });
      setSaleProducts(
        Array.isArray(saleProductsData)
          ? saleProductsData.map(toProductBoxItem)
          : []
      );

    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      console.error("Error fetching products:", error);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const settings = React.useMemo(() => {
    const products = activeTab === "new" ? newProducts : saleProducts;
    const count = products ? products.length : 0;
    const slidesToShow = 4;
    const infinite = count > slidesToShow;

    return {
      arrows: true,
      dots: false,
      infinite,
      speed: 500,
      slidesToShow,
      slidesToScroll: 2,
      autoplay: infinite,
      autoplaySpeed: 3000,
      pauseOnHover: true,
      prevArrow: <SliderArrow direction="prev" />,
      nextArrow: <SliderArrow direction="next" />,
      responsive: [
        {
          breakpoint: 1700,
          settings: { slidesToShow: 4, slidesToScroll: 2, infinite: count > 4, autoplay: count > 4 },
        },
        {
          breakpoint: 1400,
          settings: { slidesToShow: 3, slidesToScroll: 1, infinite: count > 3, autoplay: count > 3 },
        },
        {
          breakpoint: 1200,
          settings: { slidesToShow: 3, slidesToScroll: 1, infinite: count > 3, autoplay: count > 3 },
        },
        {
          breakpoint: 991,
          settings: { slidesToShow: 3, slidesToScroll: 1, infinite: count > 3, autoplay: count > 3 },
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 2, slidesToScroll: 1, infinite: count > 2, autoplay: count > 2 },
        },
        {
          breakpoint: 576,
          settings: { slidesToShow: 1, slidesToScroll: 1, infinite: count > 1, autoplay: count > 1 },
        },
      ],
    };
  }, [activeTab, newProducts.length, saleProducts.length]);

  return (
    <>
      <section className="bg-neutral-50 py-10 sm:py-12 overflow-x-hidden">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">Produits</h2>
                <p className="mt-1 text-sm font-medium text-neutral-600">Nouveautés et promotions, sélectionnées pour toi.</p>
              </div>

              <div className="w-full sm:w-auto">
                <div className="grid w-full grid-cols-2 rounded-full bg-white p-1 shadow-sm ring-1 ring-black/5 sm:inline-grid sm:w-auto sm:auto-cols-max sm:grid-flow-col">
                  <button
                    type="button"
                    onClick={() => setActiveTab("new")}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 ${activeTab === "new"
                      ? "bg-neutral-900 text-white shadow-sm"
                      : "text-neutral-700 hover:bg-black/5"
                      }`}
                  >
                    New
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("sale")}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 ${activeTab === "sale"
                      ? "bg-neutral-900 text-white shadow-sm"
                      : "text-neutral-700 hover:bg-black/5"
                      }`}
                  >
                    Sale
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6 overflow-hidden">
              {loading ? (
                <Skeleton />
              ) : error ? (
                <div className="rounded-xl bg-rose-50 p-4 text-sm font-semibold text-rose-700 ring-1 ring-rose-200">
                  {error}
                </div>
              ) : (
                (() => {
                  const products = activeTab === "new" ? newProducts : saleProducts;

                  if (!products || products.length === 0) {
                    return (
                      <div className="rounded-xl bg-neutral-50 p-4 text-sm font-semibold text-neutral-700 ring-1 ring-black/5">
                        Aucun produit à afficher.
                      </div>
                    );
                  }

                  return (
                    <div className="-mx-2">
                      <div className="mb-3 text-xs font-semibold text-neutral-500">
                        {products.length} produit(s)
                      </div>
                      <Slider {...settings} className="relative">
                        {products.map((itm, i) => (
                          <div key={i} className="px-2 py-2">
                            <div className="h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
                              <ProductBox2
                                hoverEffect={true}
                                newLabel={activeTab === "new"}
                                sale={activeTab === "sale"}
                                item={itm}
                                addCart={() => addToCart(itm)}
                                addWish={() => addToWish(itm)}
                              />
                            </div>
                          </div>
                        ))}
                      </Slider>
                    </div>
                  );
                })()
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TabProduct;

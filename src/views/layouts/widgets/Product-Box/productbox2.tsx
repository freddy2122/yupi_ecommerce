/* eslint-disable @next/next/no-img-element */
"use client";

import React, { Fragment, useState, useContext, useEffect } from "react";
import { createPortal } from "react-dom";
import { CartContext } from "../../../../helpers/cart/cart.context";
import { CurrencyContext } from "../../../../helpers/currency/CurrencyContext";
import { ChevronLeft, ChevronRight, Eye, Heart, ShoppingBag, Star, X } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { resolveImageSrc } from "@/services/apiService";

// API-based product type
export interface VariantType {
  color: string;
  size: string;
  _id: string;
  id: string;
}

export interface ProductType {
  _id: string;
  id: string;
  title: string;
  imgCover: string;
  images: string[];
  description: string;
  price: number;
  priceAfterDiscount: number | null;
  quantity: number;
  sold: number;
  category: string;
  subcategory: string;
  brand: string;
  variants: VariantType[];
  isFeatured: boolean;
  isOnSale: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  reviews: any[];
}

interface ProductBox2Props {
  item: ProductType;
  addCart: Function;
  addWish: Function;
  incrementQty?: Function;
  hoverEffect: any;
  layout?: string;
  discount?: number;
  stock?: number;
  newLabel?: boolean;
  sale?: boolean;
  type?: Array<string>;
}

const ProductBox2: React.FC<ProductBox2Props> = (data) => {
  const { cartItems, updateQty, removeFromCart } = useContext(CartContext);
  const currencyContext = useContext(CurrencyContext);
  const [quantity, setQuantity] = useState(1);
  const [stock1, setstock] = useState("InStock");
  const router = useRouter();
  const [modal, setModal] = useState(false);
  const [mounted, setMounted] = useState(false);
  const uniqueSize: any[] = [];
  const selectedCurr = (currencyContext as any)?.selectedCurr ?? { currency: "USD", symbol: "$", value: 1 };
  const titleProps = typeof data.item.title === "string" && data.item.title.trim().length > 0
    ? data.item.title.trim().replace(/\s+/g, "-").toLowerCase()
    : "product";
  const firstImageSrc = typeof data.item.images?.[0] === "string" ? data.item.images[0] : "";
  const imgCoverSrc = resolveImageSrc((data.item.imgCover || firstImageSrc) as unknown);

  const formattedPrice = (value: number) => `${selectedCurr.symbol}${(value * selectedCurr.value).toFixed(2)}`;
  const hasDiscount = typeof data.item.priceAfterDiscount === "number" && data.item.priceAfterDiscount !== null;
  const isOutOfStock = data.item.quantity <= 0 || stock1 !== "InStock";

  const minusQty = () => {
    if (quantity > 1) {
      setstock("InStock");
      const qty = quantity - 1;
      setQuantity(qty);
      updateQty(data.item, qty);
    } else {
      removeFromCart(data.item);
    }
  };

  const plusQty = () => {
    if (+data.item.quantity > +quantity) {
      const qty = quantity + 1;
      setQuantity(qty);
      updateQty(data.item, qty);
    } else {
      setstock("Out of Stock !");
    }
  };

  const QuickView = () => {
    setModal(!modal);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!modal) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [modal]);

  const clickProductDetail = () => {
    router.push(`/product-details/${data.item._id || data.item.id}-${titleProps}`);
  };

  useEffect(() => {
    cartItems.filter((elem: any) => {
      if (elem.id === data.item.id) setQuantity(elem.qty);
    });
  }, [cartItems, data.item.id]);

  // Collect unique sizes from variants
  if (data.item.variants) {
    data.item.variants.forEach((vari: VariantType) => {
      if (vari.size && !uniqueSize.includes(vari.size)) uniqueSize.push(vari.size);
    });
  }

  return (
    <Fragment>
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <div className="relative aspect-[4/5] w-full overflow-hidden" onClick={clickProductDetail}>
          <img
            src={imgCoverSrc}
            alt={typeof data.item.title === "string" ? data.item.title : "product"}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/5" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {data.item.isFeatured && (
              <span className="inline-flex items-center rounded-full bg-neutral-900/90 px-2.5 py-1 text-xs font-semibold text-white">
                New
              </span>
            )}
            {data.item.isOnSale && (
              <span className="inline-flex items-center rounded-full bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">
                Sale
              </span>
            )}
            {isOutOfStock ? (
              <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-900 ring-1 ring-black/10">
                Out of stock
              </span>
            ) : null}
          </div>

          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                data.addCart(data.item);
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow-sm ring-1 ring-black/10 transition hover:bg-white"
              aria-label="Add to cart"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                data.addWish(data.item);
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow-sm ring-1 ring-black/10 transition hover:bg-white"
              aria-label="Add to wishlist"
            >
              <Heart className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                QuickView();
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow-sm ring-1 ring-black/10 transition hover:bg-white"
              aria-label="Quick view"
            >
              <Eye className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
            ))}
            <span className="ml-2 text-xs font-semibold text-neutral-500">(5.0)</span>
          </div>

          <Link
            href={`/product-details/${data.item._id || data.item.id}-${titleProps}`}
            className="mt-2 block"
          >
            <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-neutral-900 sm:text-base">
              {data.item.title}
            </h3>
          </Link>

          <div className="mt-3 flex items-end justify-between gap-3">
            <div className="flex flex-col">
              {hasDiscount ? (
                <div className="flex items-center gap-2">
                  <span className="text-base font-semibold text-neutral-900">
                    {formattedPrice(data.item.priceAfterDiscount as number)}
                  </span>
                  <span className="text-sm font-semibold text-neutral-500 line-through">
                    {formattedPrice(data.item.price)}
                  </span>
                </div>
              ) : (
                <span className="text-base font-semibold text-neutral-900">{formattedPrice(data.item.price)}</span>
              )}
              <span className="mt-1 text-xs font-medium text-neutral-500">{data.item.brand}</span>
            </div>

            <button
              type="button"
              onClick={() => data.addCart(data.item)}
              className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isOutOfStock}
            >
              Add to cart
            </button>
          </div>
        </div>
          {/* <div className="addtocart_btn">
            <button
              className="add-button add_cart"
              title="Add to cart"
              onClick={() => {
                data.item.quantity > 0 ? (setOpenQty(true), updateQty(data.item, quantity)) : "";
              }}>
              add to cart
            </button>
            <div className={`qty-box cart_qty ${openQty ? "open" : ""}`}>
              <div className="input-group">
                <button type="button" className="btn quantity-left-minus" data-type="minus" data-field="" onClick={minusQty}>
                  <i className="fa fa-minus" aria-hidden="true"></i>
                </button>
                <Input type="text" name="quantity" value={quantity} className="form-control input-number qty-input" readOnly />
                <button type="button" className="btn quantity-right-plus" data-type="plus" data-field="" onClick={plusQty}>
                  <i className="fa fa-plus" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </div> */}
        </div>
      {/* </Masonry> */}
      {mounted && modal
        ? createPortal(
            <div className="fixed inset-0 z-[9999]">
              <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setModal(false)}
                aria-hidden="true"
              />

              <div className="absolute inset-0 overflow-y-auto p-4 sm:p-6">
                <div className="mx-auto w-full max-w-4xl">
                  <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={`quick-view-${data.item._id || data.item.id}`}
                    tabIndex={-1}
                    className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/10 sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        id={`quick-view-${data.item._id || data.item.id}`}
                        className="text-base font-semibold text-neutral-900 sm:text-lg"
                      >
                        Quick view
                      </h3>
                      <button
                        type="button"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/5 text-neutral-700 transition hover:bg-black/10"
                        onClick={() => setModal(false)}
                        aria-label="Close"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="overflow-hidden rounded-2xl bg-neutral-50 ring-1 ring-black/5">
                        <img
                          src={data.item.images && data.item.images.length > 0 ? data.item.images[0] : data.item.imgCover}
                          alt={data.item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div>
                        <h2 className="text-xl font-semibold tracking-tight text-neutral-900">{data.item.title}</h2>
                        <div className="mt-2 flex items-center gap-2">
                          {hasDiscount ? (
                            <>
                              <span className="text-lg font-semibold text-neutral-900">
                                {formattedPrice(data.item.priceAfterDiscount as number)}
                              </span>
                              <span className="text-sm font-semibold text-neutral-500 line-through">{formattedPrice(data.item.price)}</span>
                            </>
                          ) : (
                            <span className="text-lg font-semibold text-neutral-900">{formattedPrice(data.item.price)}</span>
                          )}
                        </div>

                        <div className="mt-4 rounded-xl bg-neutral-50 p-4 ring-1 ring-black/5">
                          <h6 className="text-sm font-semibold text-neutral-900">Product details</h6>
                          <p className="mt-2 text-sm leading-6 text-neutral-600">{data.item.description}</p>
                        </div>

                        {uniqueSize.length > 0 ? (
                          <div className="mt-4">
                            <h6 className="text-sm font-semibold text-neutral-900">Sizes</h6>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {uniqueSize.map((size, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-900 ring-1 ring-black/10 hover:bg-black/5"
                                  onClick={(e) => e.preventDefault()}
                                >
                                  {size}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {stock1 !== "InStock" ? (
                          <div className="mt-3 text-sm font-semibold text-rose-600">Out Of Stock</div>
                        ) : null}

                        <div className="mt-4">
                          <h6 className="text-sm font-semibold text-neutral-900">Quantity</h6>
                          <div className="mt-2 inline-flex items-center rounded-full bg-white p-1 ring-1 ring-black/10">
                            <button
                              type="button"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-900 transition hover:bg-black/5"
                              onClick={minusQty}
                              aria-label="Decrease quantity"
                            >
                              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                            </button>
                            <input
                              type="text"
                              name="quantity"
                              value={quantity}
                              readOnly
                              className="w-12 bg-transparent text-center text-sm font-semibold text-neutral-900 outline-none"
                            />
                            <button
                              type="button"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-900 transition hover:bg-black/5"
                              onClick={plusQty}
                              aria-label="Increase quantity"
                            >
                              <ChevronRight className="h-5 w-5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                          <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
                            onClick={() => data.addCart(data.item)}
                            disabled={isOutOfStock}
                          >
                            Add to cart
                          </button>
                          <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-full bg-black/5 px-5 py-2.5 text-sm font-semibold text-neutral-900 ring-1 ring-black/10 transition hover:bg-black/10"
                            onClick={clickProductDetail}
                          >
                            View detail
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </Fragment>
  );
};
export default ProductBox2;
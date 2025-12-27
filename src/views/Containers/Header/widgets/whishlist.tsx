/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { NextPage } from "next";
import { WishlistContext } from "../../../../helpers/wishlist/wish.context";
import { Media } from "@/reactstrap-shim";
import Link from "next/link";
import { useTranslation } from "react-i18next";

const Wishlist: NextPage = () => {
  const [openWishlist, setOpenWishlist] = useState(false);
  const { wishlistItems, removeFromWish } = React.useContext(WishlistContext);
  const totalItem = wishlistItems.length;
  const { t } = useTranslation("common");
  return (
    <>
      <li className="mobile-wishlist" onClick={() => setOpenWishlist(!openWishlist)}>
        <a>
          <i className="icon-heart"></i>
          <div className="cart-item">
            <div>
              {totalItem} {t("item")} <span>{t("wishlist")}</span>
            </div>
          </div>
        </a>
      </li>
      <div id="wishlist_side" className={`add_to_cart right ${openWishlist ? "open-side" : ""}`}>
        <a href="#" className="overlay" onClick={() => setOpenWishlist(!openWishlist)}></a>
        <div className="cart-inner bg-white shadow-2xl">
          <div className="cart_top flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h3 className="m-0 text-base font-semibold text-gray-900">my wishlist</h3>
            <div className="close-cart" onClick={() => setOpenWishlist(!openWishlist)}>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50">
                <i className="fa fa-times" aria-hidden="true"></i>
              </a>
            </div>
          </div>
          {wishlistItems && wishlistItems.length > 0 ? (
            <>
              <div className="cart_media px-5 py-4">
                <ul className="cart_product space-y-3">
                  {wishlistItems &&
                    wishlistItems.map((item:any, index:number) => {
                      return (
                        <li key={item?._id || item?.id || `${item?.title}-${index}` || index} className="relative rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                          <div className="media flex items-start gap-3">
                            <a href="#">
                              <div className="me-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg bg-gray-50">
                                <Media alt="" className="h-full w-full object-contain" src={`/images/${item.images[0].src}`} />
                              </div>
                            </a>
                            <div className="media-body min-w-0 flex-1">
                              <a href="#">
                                <h4 className="m-0 line-clamp-2 text-sm font-medium text-gray-900">{item.title}</h4>
                              </a>
                              <div className="mt-1 text-xs text-gray-500">{item.type}</div>
                              <div className="mt-2 text-sm font-semibold text-gray-900">${item.price}</div>
                            </div>
                          </div>
                          <div className="close-circle absolute right-3 top-3">
                            <a
                              href="#"
                              onClick={() => removeFromWish(item)}
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                              aria-label="Remove from wishlist"
                            >
                              <i className="ti-trash" aria-hidden="true"></i>
                            </a>
                          </div>
                        </li>
                      );
                    })}
                </ul>
                <ul className="cart_total mt-5">
                  <li>
                    <div className="buttons">
                      <Link href="/pages/account/wishlist" className="btn btn-normal btn-block  view-cart w-full">
                        view wislist
                      </Link>
                    </div>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <div className="cart_media px-5 py-10">
              <div className="flex min-h-[calc(100vh-140px)] flex-col items-center justify-center text-center">
                <img src="/images/empty-wishlist.png" className="!float-none !mx-auto !block !h-20 !w-20 object-contain" alt="" />
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  <strong>Your wishlist is Empty</strong>
                </h3>
                <h4 className="mt-1 text-sm text-gray-600">Explore more shortlist some items.</h4>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Wishlist;

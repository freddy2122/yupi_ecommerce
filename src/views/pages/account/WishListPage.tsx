/* eslint-disable @next/next/no-img-element */
import React from "react";
import { NextPage } from "next";
import { CartContext } from "../../../helpers/cart/cart.context";
import { WishlistContext } from "../../../helpers/wishlist/wish.context";
import Link from "next/link";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";
import { X, ShoppingBag, ArrowRight } from "lucide-react";

interface WishlistItem {
  _id?: string;
  id?: string;
  title?: string;
  price: number;
  images: { src: string }[];
  description?: string;
}

const WishListPage: NextPage = () => {
  const { wishlistItems, removeFromWish } = React.useContext(WishlistContext) as unknown as {
    wishlistItems: WishlistItem[];
    removeFromWish: (item: WishlistItem) => void;
  };
  const { addToCart } = React.useContext(CartContext) as unknown as {
    addToCart: (item: WishlistItem) => void;
  };
  const { selectedCurr } = React.useContext(CurrencyContext);
  const { symbol, value } = selectedCurr;

  const handleAddCart = (item: WishlistItem) => {
    addToCart(item);
    removeFromWish(item);
  };

  const formatPrice = (price: number) => {
    return (price * value).toFixed(2);
  };

  return (
    <section className="py-12 bg-gray-50 min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
            <p className="text-gray-500">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved for later
            </p>
          </div>
          {wishlistItems.length > 0 && (
            <Link href="/collections/no-sidebar" className="text-primary font-semibold hover:text-gray-900 transition-colors flex items-center gap-2 mt-4 md:mt-0">
              Continue Shopping <ArrowRight size={18} />
            </Link>
          )}
        </div>

        {wishlistItems && wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item, index) => (
              <div
                key={item._id || item.id || index}
                className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Image Area */}
                <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
                  <Link href={`/product/${item.id}`}>
                    <img
                      src={item.images?.[0]?.src || "/images/placeholder.jpg"}
                      alt={item.title || "Product Image"}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </Link>

                  {/* Remove Action */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      removeFromWish(item);
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors shadow-sm"
                    title="Remove from wishlist"
                  >
                    <X size={18} />
                  </button>

                  {/* Add to Cart Overlay (Mobile Friendly: Always visible button below) */}
                  <div className="absolute inset-x-0 bottom-4 px-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden md:block">
                    <button
                      onClick={() => handleAddCart(item)}
                      className="w-full py-3 bg-gray-900 text-white font-bold rounded-lg hover:bg-black shadow-lg flex items-center justify-center gap-2"
                    >
                      <ShoppingBag size={18} /> Move to Cart
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <Link href={`/product/${item.id}`} className="block">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 hover:text-primary transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                  </Link>

                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
                    <div className="flex flex-col">
                      <span className="text-xs text-green-600 font-semibold uppercase tracking-wide">In Stock</span>
                      <span className="text-xl font-bold text-gray-900">
                        {symbol}{formatPrice(item.price)}
                      </span>
                    </div>

                    {/* Mobile Add to Cart */}
                    <button
                      onClick={() => handleAddCart(item)}
                      className="md:hidden p-3 bg-gray-900 text-white rounded-lg"
                    >
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag size={40} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Explore our collections and save your favorite items for later. They will appear here.
            </p>
            <Link
              href="/collections/no-sidebar"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-all hover:shadow-lg"
            >
              Start Shopping <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default WishListPage;

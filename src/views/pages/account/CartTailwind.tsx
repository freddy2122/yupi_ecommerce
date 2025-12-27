import React, { useContext, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { CartContext } from "@/helpers/cart/cart.context";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1").replace(/\/$/, "");
const API_ORIGIN = (() => {
    try {
        return new URL(API_BASE_URL).origin;
    } catch {
        return "";
    }
})();

const normalizeImageSrc = (src: string): string => {
    const raw = String(src ?? "").trim();
    if (!raw) return "/images/placeholder.jpg";

    if (raw.startsWith("data:")) return raw;
    if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;

    // Next/Image requires either an absolute URL or a path starting with '/'.
    // Our API often returns paths like 'uploads/products/...'. Those live on the API origin.
    const clean = raw.replace(/^\//, "");
    if (API_ORIGIN) return `${API_ORIGIN}/${clean}`;

    return `/${clean}`;
};

interface CartImage {
    src: string;
}

interface CartItem {
    id: string;
    title: string;
    price: number;
    qty: number;
    stock: number;
    total: number;
    imgCover?: string;
    images?: CartImage[] | string[];
}

const CartTailwind = () => {
    const { cartItems, updateQty, removeFromCart, cartTotal } = useContext(CartContext) as unknown as {
        cartItems: CartItem[];
        updateQty: (item: CartItem, quantity: number) => void;
        removeFromCart: (item: CartItem) => void;
        cartTotal: number;
    };
    const { selectedCurr } = useContext(CurrencyContext);
    const { symbol, value } = selectedCurr;

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const handleQtyUpdate = (item: CartItem, quantity: number) => {
        if (quantity >= 1) {
            updateQty(item, quantity);
        }
    };

    if (!cartItems || cartItems.length === 0) {
        return (
            <div className="section-big-py-space bg-gray-50 min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-6 inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-lg text-primary">
                        <ShoppingBag size={48} className="opacity-50" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 font-poppins">Your Cart is Empty</h2>
                    <p className="text-gray-500 mb-8 max-w-md mx-auto">Looks like you haven’t added anything to your cart yet. Explore our products and find something you love.</p>
                    <Link href="/" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:-translate-y-1">
                        Start Shopping <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <section className="py-12 bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 max-w-6xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8 font-poppins">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items List */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item: CartItem, index: number) => {
                            const firstImage = Array.isArray(item.images)
                                ? typeof item.images[0] === "string"
                                    ? item.images[0]
                                    : (item.images[0] as CartImage | undefined)?.src
                                : undefined;
                            const imageSrc = normalizeImageSrc(item.imgCover || firstImage || "/images/placeholder.jpg");
                            const itemSlug = typeof item.title === "string" && item.title.trim().length > 0
                                ? item.title.trim().replace(/\s+/g, "-").toLowerCase()
                                : "product";
                            const productDetailsHref = item.id
                                ? `/product-details/${String(item.id)}-${itemSlug}`
                                : "/product-details";
                            return (
                                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all hover:shadow-md">
                                    {/* Image */}
                                    <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                                        <Image src={imageSrc} alt={item.title} fill className="object-cover" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <Link href={productDetailsHref} className="block">
                                            <h3 className="text-lg font-semibold text-gray-900 truncate hover:text-primary transition-colors">{item.title}</h3>
                                        </Link>
                                        <p className="text-primary font-bold mt-1">
                                            {symbol}{(item.price * value).toFixed(2)}
                                        </p>
                                        {/* Variants if any */}
                                        {/* <p className="text-sm text-gray-400 mt-1">Size: M | Color: Red</p> */}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-6 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                                        {/* Qty */}
                                        <div className="flex items-center border border-gray-200 rounded-full bg-gray-50">
                                            <button
                                                onClick={() => handleQtyUpdate(item, item.qty - 1)}
                                                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
                                                disabled={item.qty <= 1}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-8 text-center text-sm font-semibold text-gray-900">{item.qty}</span>
                                            <button
                                                onClick={() => handleQtyUpdate(item, item.qty + 1)}
                                                className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"
                                                disabled={item.qty >= item.stock}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        {/* Total for Item */}
                                        <div className="text-right min-w-[80px] hidden sm:block">
                                            <span className="block text-sm text-gray-400">Total</span>
                                            <span className="block font-bold text-gray-900">{symbol}{(item.total * value).toFixed(2)}</span>
                                        </div>

                                        {/* Remove */}
                                        <button
                                            onClick={() => removeFromCart(item)}
                                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                            title="Remove Item"
                                        >
                                            <X size={20} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-gray-900">{symbol}{(cartTotal * value).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-500 font-medium">Free</span>
                                </div>
                                {/* <div className="flex justify-between text-gray-600">
                                    <span>Tax</span>
                                    <span className="font-medium text-gray-900">{symbol}0.00</span>
                                </div> */}
                            </div>

                            <div className="border-t border-gray-100 pt-4 mb-6">
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-bold text-primary">{symbol}{(cartTotal * value).toFixed(2)}</span>
                                </div>
                            </div>

                            <Link href="/account/checkout" className="block w-full text-center bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:-translate-y-1 mb-4">
                                Proceed to Checkout
                            </Link>

                            <Link href="/" className="block w-full text-center text-gray-500 hover:text-primary transition-colors text-sm font-medium">
                                or Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CartTailwind;

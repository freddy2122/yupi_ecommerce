"use client";

import React, { useState, useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ShieldCheck, Truck, CreditCard, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { CartContext } from "@/helpers/cart/cart.context";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";
import { createCashOrderAPI } from "@/services/apiService";
import { useAuth } from "@/helpers/auth/useAuth";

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

    const clean = raw.replace(/^\//, "");
    if (API_ORIGIN) return `${API_ORIGIN}/${clean}`;
    return `/${clean}`;
};

interface CheckoutCartImage {
    src: string;
}

interface CheckoutCartItem {
    id: string;
    title: string;
    price: number;
    qty: number;
    total: number;
    imgCover?: string;
    images?: CheckoutCartImage[] | string[];
}

interface OrderResponse {
    _id?: string;
}

interface FormType {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    country: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
}

const CheckoutTailwind = () => {
    const { cartItems, cartTotal, emptyCart } = useContext(CartContext) as unknown as {
        cartItems: CheckoutCartItem[];
        cartTotal: number;
        emptyCart: () => void;
    };
    const { selectedCurr } = useContext(CurrencyContext);
    const { symbol, value } = selectedCurr;
    useAuth();
    const router = useRouter();

    const [walletBalance, setWalletBalance] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);

    // Form handling
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<FormType>();

    // Load initial data
    useEffect(() => {
        // Load Wallet
        const wb = Number(localStorage.getItem('TW') || 0);
        setWalletBalance(wb);

        // Load User Info if available
        try {
            const personalInfo = JSON.parse(localStorage.getItem('personalInfo') || '{}');
            const addressInfo = JSON.parse(localStorage.getItem('addressInfo') || '{}');

            if (personalInfo.Name) {
                const [first = '', last = ''] = personalInfo.Name.split(' ');
                setValue('firstName', first);
                setValue('lastName', last);
                setValue('phone', personalInfo.PhoneNo);
                setValue('email', personalInfo.Email);
            }

            if (addressInfo) {
                setValue('address', addressInfo.Address1);
                setValue('country', addressInfo.Country || 'United State');
                setValue('state', addressInfo.State);
                setValue('city', addressInfo.City);
                setValue('pincode', addressInfo.PostalCode);
            }
        } catch (e) {
            console.error("Error loading cached data", e);
        }
    }, [setValue]);

    const onSubmit = async (data: FormType) => {
        if (cartTotal <= 0) {
            toast.error("Your cart is empty!");
            return;
        }

        if (walletBalance < cartTotal) {
            toast.error("Insufficient wallet balance!");
            return;
        }

        setIsProcessing(true);

        try {
            const orderData = {
                shippingAddress: {
                    street: `${data.address}, ${data.city}`,
                    city: data.city,
                    phone: parseInt(data.phone.replace(/\D/g, '')) || 0
                }
            };

            // API Call
            const orderResponse = (await createCashOrderAPI(orderData)) as unknown as OrderResponse;

            // Update Wallet
            const newBalance = walletBalance - cartTotal;
            localStorage.setItem('TW', newBalance.toString());
            setWalletBalance(newBalance);

            // Save Order Details for Success Page
            localStorage.setItem("order-success-items", JSON.stringify(cartItems));
            localStorage.setItem("order-total", cartTotal.toString());

            const billingDetails = {
                ...data,
                orderDate: new Date().toISOString(),
                orderId: orderResponse._id || 'ORD-' + Date.now()
            };
            localStorage.setItem("billing-details", JSON.stringify(billingDetails));

            emptyCart();
            toast.success("Order placed successfully!");
            router.push("/pages/order-success");

        } catch (error: unknown) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Failed to place order.";
            toast.error(message);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-7xl">
                <h1 className="text-3xl font-bold text-gray-900 mb-8 font-poppins">Checkout</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Billing Details */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm mr-3">1</span>
                                Billing Details
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                    <input
                                        {...register("firstName", { required: true })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.firstName ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="John"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                    <input
                                        {...register("lastName", { required: true })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.lastName ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                    <input
                                        {...register("phone", { required: true, pattern: /\d+/ })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.phone ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="+1 234 567 890"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input
                                        {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.email ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                                    <input
                                        {...register("address", { required: true, minLength: 5 })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.address ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="123 Main St, Apt 4B"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                                    <select
                                        {...register("country", { required: true })}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    >
                                        <option value="United State">United States</option>
                                        <option value="India">India</option>
                                        <option value="United Kingdom">United Kingdom</option>
                                        <option value="Canada">Canada</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Town / City</label>
                                    <input
                                        {...register("city", { required: true })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.city ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="New York"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                                    <input
                                        {...register("state", { required: true })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.state ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="NY"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Zip / Postal Code</label>
                                    <input
                                        {...register("pincode", { required: true })}
                                        className={`w-full px-4 py-3 rounded-lg border bg-gray-50 focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all ${errors.pincode ? 'border-red-500' : 'border-gray-200 focus:border-primary'}`}
                                        placeholder="10001"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                            <Link href="/account/cart" className="flex items-center text-primary text-sm font-bold hover:underline mb-4">
                                Return to Cart
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <h3 className="text-xl font-bold text-gray-900 mb-6">Your Order</h3>

                            <div className="space-y-4 max-h-80 overflow-y-auto pr-2 custom-scrollbar mb-6">
                                {cartItems.map((item: CheckoutCartItem, i: number) => (
                                    <div key={i} className="flex gap-4 py-3 border-b border-gray-50 last:border-0">
                                        <div className="relative w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                            <Image
                                                src={normalizeImageSrc(
                                                    item.imgCover ||
                                                        (Array.isArray(item.images)
                                                            ? typeof item.images[0] === "string"
                                                                ? item.images[0]
                                                                : (item.images[0] as CheckoutCartImage | undefined)?.src
                                                            : undefined) ||
                                                        "/images/placeholder.jpg"
                                                )}
                                                alt={item.title}
                                                fill
                                                className="object-cover"
                                            />
                                            <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-bl-md">
                                                x{item.qty}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{item.title}</h4>
                                            <span className="text-xs text-gray-500">{symbol}{(item.price * value).toFixed(2)}</span>
                                        </div>
                                        <div className="text-sm font-bold text-gray-900">
                                            {symbol}{(item.total * value).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3 pt-4 border-t border-gray-100">
                                <div className="flex justify-between text-gray-600 text-sm">
                                    <span>Subtotal</span>
                                    <span>{symbol}{(cartTotal * value).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600 text-sm">
                                    <span>Shipping</span>
                                    <span className="text-green-500 font-medium">Free</span>
                                </div>
                                <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                                    <span className="text-lg font-bold text-gray-900">Total</span>
                                    <span className="text-2xl font-bold text-primary">{symbol}{(cartTotal * value).toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Wallet Balance */}
                            <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <p className="text-sm text-gray-500 mb-1">Wallet Balance</p>
                                <p className="text-lg font-bold text-gray-900">{symbol}{(walletBalance * value).toFixed(2)}</p>
                                {walletBalance < cartTotal && (
                                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                                        <ShieldCheck size={12} /> Insufficient funds
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={walletBalance < cartTotal || isProcessing}
                                className="w-full mt-6 bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
                            >
                                {isProcessing ? 'Processing...' : 'Place Order Now'}
                                <ChevronRight size={18} />
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-4 text-gray-400">
                                <CreditCard size={24} />
                                <ShieldCheck size={24} />
                                <Truck size={24} />
                            </div>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default CheckoutTailwind;

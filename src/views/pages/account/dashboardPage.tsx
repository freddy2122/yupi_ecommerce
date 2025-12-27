"use client";

import { NextPage } from "next";
import { useEffect, useState, useContext } from "react";
import Link from "next/link";
import { getUserOrdersAPI } from "@/services/apiService";
import { WishlistContext } from "@/helpers/wishlist/wish.context";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  LogOut,
  ShoppingBag,
  Wallet,
  Calendar,
  ChevronRight,
  TrendingUp
} from "lucide-react";

// Interfaces
interface PersonalInfo {
  Name?: string;
  Email?: string;
}

interface AddressInfo {
  Address1?: string;
  City?: string;
  State?: string;
  Country?: string;
  PostalCode?: string;
}

interface Order {
  _id: string;
  createdAt?: string;
  orderAt?: string;
  orderStatus?: string;
  totalOrderPrice?: number;
  isPaid?: boolean;
}

interface WishlistImage {
  src: string;
}

interface WishlistItem {
  id: string;
  title?: string;
  price?: number | string;
  images?: WishlistImage[] | string[];
}

const Dashboard: NextPage = () => {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo | null>(null);
  const [addressInfo, setAddressInfo] = useState<AddressInfo | null>(null);
  const [tw, setTw] = useState<string>("0");
  const [activeTab, setActiveTab] = useState<string>("account-info");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const { selectedCurr } = useContext(CurrencyContext);
  const { symbol, value } = selectedCurr;

  const { wishlistItems, removeFromWish } = useContext(WishlistContext) as unknown as {
    wishlistItems: WishlistItem[];
    removeFromWish: (item: WishlistItem) => void;
  };

  useEffect(() => {
    const storedPersonalInfo = localStorage.getItem("personalInfo");
    const storedAddressInfo = localStorage.getItem("addressInfo");
    const TW = localStorage.getItem("TW");
    setTw(TW ?? "0");

    if (storedPersonalInfo) {
      setPersonalInfo(JSON.parse(storedPersonalInfo) as unknown as PersonalInfo);
    }
    if (storedAddressInfo) {
      setAddressInfo(JSON.parse(storedAddressInfo) as unknown as AddressInfo);
    }
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoadingOrders(true);
      const userOrders = (await getUserOrdersAPI()) as unknown as Order[];
      setOrders(userOrders);
    } catch (error) {
      console.error('Failed to load orders:', error);
    } finally {
      setLoadingOrders(false);
    }
  };

  // Status Badge Helper
  const getStatusBadge = (status: string | undefined) => {
    const s = status?.toLowerCase() || 'processing';
    const styles: Record<string, string> = {
      delivered: 'bg-green-100 text-green-700 ring-green-600/20',
      shipped: 'bg-blue-100 text-blue-700 ring-blue-600/20',
      processing: 'bg-amber-100 text-amber-700 ring-amber-600/20',
      canceled: 'bg-red-100 text-red-700 ring-red-600/20',
    };
    return (
      <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${styles[s] || styles['processing']}`}>
        {s.charAt(0).toUpperCase() + s.slice(1)}
      </span>
    );
  };

  // Navigation Items
  const navItems = [
    { id: 'account-info', label: 'Overview', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    // { id: 'addresses', label: 'Addresses', icon: MapPin }, // Potential future tab
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Header content */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Account</h1>
          <p className="mt-2 text-sm text-gray-500">Welcome back, {personalInfo?.Name || 'User'}</p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">

          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 mb-8 lg:mb-0">
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`
                      w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200
                      ${isActive
                        ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-gray-900/5'
                        : 'text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm'
                      }
                    `}
                  >
                    <Icon className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? 'text-indigo-600' : 'text-gray-400'}`} />
                    {item.label}
                  </button>
                );
              })}

              {/* Logout Button (Visual only for now since logic wasn't in original file) */}
              <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 transition-all duration-200 mt-6">
                <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
                Sign Out
              </button>
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9 space-y-6">

            {/* TAB: ACCOUNT INFO (OVERVIEW) */}
            {activeTab === 'account-info' && (
              <div className="space-y-6 animate-in fade-in duration-300">

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100">
                    <div className="flex items-center">
                      <div className="bg-indigo-50 p-3 rounded-lg">
                        <Wallet className="h-6 w-6 text-indigo-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Wallet Balance</p>
                        <p className="text-2xl font-bold text-gray-900">{tw}</p>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-gray-100">
                    <div className="flex items-center">
                      <div className="bg-emerald-50 p-3 rounded-lg">
                        <ShoppingBag className="h-6 w-6 text-emerald-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-500">Total Orders</p>
                        <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Profile & Address Cards */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {/* Profile Card */}
                  <div className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                      <h3 className="text-base font-semibold leading-6 text-gray-900">Personal Information</h3>
                      <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">Edit</button>
                    </div>
                    <div className="px-6 py-5">
                      <dl className="space-y-4">
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Full Name</dt>
                          <dd className="mt-1 text-sm text-gray-900 font-medium">{personalInfo?.Name || "Not set"}</dd>
                        </div>
                        <div>
                          <dt className="text-sm font-medium text-gray-500">Email Address</dt>
                          <dd className="mt-1 text-sm text-gray-900 font-medium">{personalInfo?.Email || "Not set"}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Address Card */}
                  <div className="rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                      <h3 className="text-base font-semibold leading-6 text-gray-900">Default Address</h3>
                      <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">Manage</button>
                    </div>
                    <div className="px-6 py-5">
                      {addressInfo ? (
                        <div className="space-y-1">
                          <div className="flex items-start text-sm text-gray-900">
                            <MapPin className="h-5 w-5 text-gray-400 mr-2 shrink-0 mt-0.5" />
                            <span>
                              <span className="font-medium block mb-1">{addressInfo.Address1}</span>
                              <span className="text-gray-500 block">{addressInfo.City}, {addressInfo.State} {addressInfo.PostalCode}</span>
                              <span className="text-gray-500 block">{addressInfo.Country}</span>
                            </span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500 italic">No default address set.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: ORDERS */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-300">
                <div className="px-6 py-5 border-b border-gray-100">
                  <h3 className="text-base font-semibold leading-6 text-gray-900">Order History</h3>
                </div>
                {loadingOrders ? (
                  <div className="p-12 text-center text-gray-500">Loading orders...</div>
                ) : orders.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full whitespace-nowrap text-left text-sm">
                      <thead className="bg-gray-50 text-gray-500">
                        <tr>
                          <th className="px-6 py-3 font-medium">Order ID</th>
                          <th className="px-6 py-3 font-medium">Date</th>
                          <th className="px-6 py-3 font-medium">Total</th>
                          <th className="px-6 py-3 font-medium">Status</th>
                          <th className="px-6 py-3 font-medium">Payment</th>
                          <th className="px-6 py-3 font-medium text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {orders.map((order) => (
                          <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 font-medium text-gray-900">#{order._id.slice(-8)}</td>
                            <td className="px-6 py-4 text-gray-500">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                {order.createdAt || order.orderAt
                                  ? new Date(order.createdAt ?? order.orderAt ?? 0).toLocaleDateString()
                                  : "N/A"
                                }
                              </div>
                            </td>
                            <td className="px-6 py-4 font-semibold text-gray-900">
                              {symbol}{(Number(order.totalOrderPrice || 0) * value).toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                              {getStatusBadge(order.orderStatus)}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${order.isPaid ? 'text-emerald-700 bg-emerald-50' : 'text-amber-700 bg-amber-50'}`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${order.isPaid ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                                {order.isPaid ? 'Paid' : 'Pending'}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-indigo-600 hover:text-indigo-900 font-medium text-xs">View Details</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <ShoppingBag className="mx-auto h-12 w-12 text-gray-300" />
                    <h3 className="mt-2 text-sm font-semibold text-gray-900">No orders</h3>
                    <p className="mt-1 text-sm text-gray-500">You haven’t placed any orders yet.</p>
                    <div className="mt-6">
                      <Link href="/" className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">
                        Start Shopping
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: WISHLIST */}
            {activeTab === 'wishlist' && (
              <div className="animate-in fade-in duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">My Wishlist ({wishlistItems.length})</h3>
                </div>

                {wishlistItems && wishlistItems.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistItems.map((item: WishlistItem) => (
                      <div key={item.id} className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
                        <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
                          <img
                            src={`${(Array.isArray(item.images) && typeof item.images[0] === "object" && item.images[0] && "src" in item.images[0] ? (item.images[0] as WishlistImage).src : item.images?.[0]) ?? "/images/placeholder.jpg"}`}
                            alt={item.title ?? "Product"}
                            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                          />
                          <button
                            onClick={() => removeFromWish(item)}
                            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-rose-500 hover:bg-rose-50 transition-colors shadow-sm"
                            title="Remove from wishlist"
                          >
                            <Heart className="h-4 w-4 fill-current" />
                          </button>
                        </div>
                        <div className="p-4">
                          <h3 className="text-sm font-medium text-gray-900 line-clamp-1 mb-1">
                            <Link href={`/product-details/${String(item.id)}-${typeof item.title === "string" && item.title.trim().length > 0 ? item.title.trim().replace(/\s+/g, "-").toLowerCase() : "product"}`}>
                              <span className="absolute inset-0" />
                              {item.title}
                            </Link>
                          </h3>
                          <div className="flex items-center justify-between mt-2">
                            <p className="text-sm font-bold text-indigo-600">
                              {symbol}{(Number(item.price || 0) * value).toFixed(2)}
                            </p>
                            <div className="flex items-center text-xs text-indigo-600 font-medium group-hover:underline">
                              View <ChevronRight className="h-3 w-3 ml-0.5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                    <Heart className="mx-auto h-12 w-12 text-gray-300" />
                    <h3 className="mt-2 text-sm font-semibold text-gray-900">Wishlist empty</h3>
                    <p className="mt-1 text-sm text-gray-500">Save items you want to buy later.</p>
                    <div className="mt-6">
                      <Link href="/" className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">
                        Browse Products
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

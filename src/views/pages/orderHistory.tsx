"use client";
import React, { useState, useEffect } from "react";
import { Package, Calendar, ChevronRight, Truck, CheckCircle, Clock, Search, MapPin, CreditCard, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Order, getOrderByIdAPI, getUserOrdersAPI } from "@/services/apiService";
import { toast } from "react-toastify";

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [trackId, setTrackId] = useState("");
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [trackingLoading, setTrackingLoading] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const userOrders = await getUserOrdersAPI();
      // Ensure orders is always an array
      setOrders(Array.isArray(userOrders) ? userOrders : []);
    } catch (error) {
      console.error("Failed to load orders", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackId.trim()) {
      toast.error("Please enter an Order ID");
      return;
    }

    try {
      setTrackingLoading(true);
      const order = await getOrderByIdAPI(trackId.trim());
      if (order) {
        setSearchedOrder(order);
        toast.success("Order found!");
      } else {
        setSearchedOrder(null);
        toast.error("Order not found. Please check the ID.");
      }
    } catch (error) {
      console.error("Tracking error", error);
      toast.error("Unable to track order.");
    } finally {
      setTrackingLoading(false);
    }
  };

  const getStatusStep = (status: string | undefined) => {
    const s = status?.toLowerCase() || "";
    if (s === "delivered") return 4;
    if (s === "shipped") return 3;
    if (s === "processing") return 2;
    return 1; // Pending
  };

  const TrackingTimeline = ({ order }: { order: Order }) => {
    const currentStep = getStatusStep(order.orderStatus);
    const steps = [
      { id: 1, label: "Order Placed", icon: Clock },
      { id: 2, label: "Processing", icon: Package },
      { id: 3, label: "Shipped", icon: Truck },
      { id: 4, label: "Delivered", icon: CheckCircle },
    ];

    return (
      <div className="w-full py-8">
        <div className="relative flex items-center justify-between w-full max-w-3xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 -z-10" />
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-green-500 -z-10 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep >= step.id;
            const isCompleted = currentStep > step.id;

            return (
              <div key={step.id} className="flex flex-col items-center bg-white px-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${isActive
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                    }`}
                >
                  <Icon size={18} />
                </div>
                <span className={`mt-2 text-xs font-semibold ${isActive ? "text-gray-900" : "text-gray-400"}`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const OrderCard = ({ order, isHighlighted = false }: { order: Order; isHighlighted?: boolean }) => (
    <div className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${isHighlighted ? "border-green-500 ring-1 ring-green-500" : "border-gray-100"}`}>
      {/* Header */}
      <div className="bg-gray-50/50 p-6 border-b border-gray-100 flex flex-wrap gap-6 items-center justify-between">
        <div className="flex flex-wrap gap-6 md:gap-12">
          <div>
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Order ID</span>
            <span className="text-sm font-bold text-gray-900">#{order._id.slice(-8)}</span>
          </div>
          <div>
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Date</span>
            <div className="flex items-center text-sm font-medium text-gray-700">
              <Calendar size={14} className="mr-2 text-gray-400" />
              {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A"}
            </div>
          </div>
          <div>
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total</span>
            <span className="text-sm font-bold text-gray-900">${order.totalOrderPrice?.toFixed(2) || "0.00"}</span>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2 ${order.orderStatus === 'delivered' ? 'bg-green-100 text-green-700' :
            order.orderStatus === 'shipped' ? 'bg-blue-100 text-blue-700' :
              order.orderStatus === 'processing' ? 'bg-amber-100 text-amber-700' :
                'bg-gray-100 text-gray-700'
          }`}>
          <span className="capitalize">{order.orderStatus || 'Pending'}</span>
        </div>
      </div>

      {/* Tracking Visualization */}
      {isHighlighted && (
        <div className="border-b border-gray-100 p-6 bg-green-50/30">
          <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Truck size={18} className="text-green-600" />
            Tracking Status
          </h4>
          <TrackingTimeline order={order} />
        </div>
      )}

      {/* Items Preview */}
      <div className="p-6">
        {order.cartItem && order.cartItem.length > 0 ? (
          order.cartItem.map((item: any, idx: number) => (
            <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-700 font-medium">
                {/* Handle populated product or just ID */}
                {typeof item.productId === 'object' ? item.productId.title : 'Product'}
                <span className="text-gray-400 ml-2">x{item.quantity}</span>
              </span>
              <span className="text-sm font-bold text-gray-900">${item.price}</span>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500 italic">Items information not available</p>
        )}
      </div>

      {/* Footer Info */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <MapPin size={16} />
          <span>{order.shippingAddress?.street}, {order.shippingAddress?.city}</span>
        </div>
        <div className="flex items-center gap-2">
          <CreditCard size={16} />
          <span>Payment: {order.isPaid ? "Paid" : "Pending"} ({order.paymentMethod})</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Track Your Order</h1>
          <p className="text-gray-500">Enter your order ID to see the current status and delivery updates.</p>
        </div>

        {/* Track Form */}
        <div className="max-w-xl mx-auto mb-16">
          <form onSubmit={handleTrackOrder} className="relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter Order ID (e.g., 676d...)"
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                className="w-full h-14 pl-5 pr-14 rounded-2xl border-0 shadow-lg ring-1 ring-gray-100 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
              />
              <button
                type="submit"
                disabled={trackingLoading}
                className="absolute right-2 top-2 h-10 w-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-md hover:bg-primary/90 transition-all disabled:opacity-70"
              >
                {trackingLoading ? <div className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" /> : <Search size={20} />}
              </button>
            </div>
          </form>
        </div>

        {/* Searched Order Result */}
        {searchedOrder && (
          <div className="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Search size={24} className="text-primary" />
              Tracked Result
            </h2>
            <OrderCard order={searchedOrder} isHighlighted={true} />
          </div>
        )}

        {/* User Order History (if logged in) */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Clock size={24} className="text-gray-400" />
            Your Order History
          </h2>

          {loading ? (
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="h-40 bg-white rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-6">
              {orders.map(order => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
              <Package size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">No recent orders found in your history.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default OrderHistoryPage;

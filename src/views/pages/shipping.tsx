"use client";
import React, { useState, useEffect } from "react";
import { Truck, Clock, Globe, Package, AlertCircle, Menu, X, ChevronRight, FileText, MapPin } from "lucide-react";

const Shipping = () => {
    const [activeSection, setActiveSection] = useState("overview");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const sections = [
        { id: "overview", label: "Shipping Overview", icon: <FileText size={18} /> },
        { id: "methods", label: "Methods & Costs", icon: <Truck size={18} /> },
        { id: "delivery", label: "Delivery Times", icon: <Clock size={18} /> },
        { id: "international", label: "International", icon: <Globe size={18} /> },
        { id: "tracking", label: "Order Tracking", icon: <Package size={18} /> },
        { id: "issues", label: "Lost & Damaged", icon: <AlertCircle size={18} /> },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 200;

            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
                    setActiveSection(section.id);
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 100;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setActiveSection(id);
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Section */}
            <div className="bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 py-16 md:py-24 text-center max-w-4xl">
                    <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-4">
                        Shipping & Delivery
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                        Delivery Information
                    </h1>
                    <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        Fast, reliable, and worldwide. Find everything you need to know about our shipping policies, delivery times, and costs.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto">

                    {/* Mobile Menu Toggle */}
                    <div className="lg:hidden mb-6">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 font-bold text-gray-900"
                        >
                            <span>Navigate Shipping</span>
                            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                    {/* Sidebar Navigation */}
                    <div className={`lg:w-1/4 lg:block ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
                        <div className="sticky top-24 bg-white rounded-2xl shadow-sm border border-gray-100 p-2 overflow-hidden">
                            <h3 className="hidden lg:block px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                On this page
                            </h3>
                            <nav className="flex flex-col space-y-1">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => scrollToSection(section.id)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left w-full ${activeSection === section.id
                                            ? "bg-primary text-white shadow-md shadow-primary/20"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                            }`}
                                    >
                                        <span className={activeSection === section.id ? "text-white" : "text-gray-400"}>
                                            {section.icon}
                                        </span>
                                        {section.label}
                                        {activeSection === section.id && <ChevronRight size={14} className="ml-auto" />}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:w-3/4 space-y-12">

                        {/* Overview */}
                        <section id="overview" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                    <FileText size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">1. Shipping Overview</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    At Yupi Store, we are committed to delivering your order accurately, in good condition, and always on time. We partner with top-tier courier partners to ensure that your shopping experience is seamless from checkout to delivery.
                                </p>
                                <p>
                                    Please verify your shipping address at checkout to ensure proper delivery. We are not responsible for orders delivered to an incorrect address provided by the customer.
                                </p>
                            </div>
                        </section>

                        {/* Methods & Costs */}
                        <section id="methods" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                                    <Truck size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">2. Shipping Methods & Costs</h2>
                            </div>

                            <div className="overflow-hidden rounded-xl border border-gray-100">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-sm font-bold text-gray-900">Method</th>
                                            <th className="px-6 py-4 text-sm font-bold text-gray-900">Cost</th>
                                            <th className="px-6 py-4 text-sm font-bold text-gray-900">Delivery Time</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        <tr>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-gray-900 block">Standard Shipping</span>
                                                <span className="text-sm text-gray-500">Reliable ground delivery</span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">Free (Orders over $50)</td>
                                            <td className="px-6 py-4 text-gray-600">3-5 Business Days</td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-gray-900 block">Express Shipping</span>
                                                <span className="text-sm text-gray-500">Priority air delivery</span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">$12.99</td>
                                            <td className="px-6 py-4 text-gray-600">1-2 Business Days</td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4">
                                                <span className="font-bold text-gray-900 block">International</span>
                                                <span className="text-sm text-gray-500">Global tracked shipping</span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600">Calculated at checkout</td>
                                            <td className="px-6 py-4 text-gray-600">7-14 Business Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        {/* Delivery Times */}
                        <section id="delivery" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                                    <Clock size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">3. Estimated Delivery Times</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    Orders are typically processed within 1-2 business days. Delivery times are estimates and start from the date of shipping, rather than the date of order.
                                </p>
                                <ul className="space-y-4 list-none pl-0 mt-6">
                                    <li className="flex items-start gap-4">
                                        <MapPin className="text-primary shrink-0 mt-1" size={20} />
                                        <div>
                                            <strong className="block text-gray-900">Domestic Orders (USA)</strong>
                                            <span className="text-sm">Expect delivery within 3-5 business days for standard shipping and 1-2 days for express.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <Globe className="text-primary shrink-0 mt-1" size={20} />
                                        <div>
                                            <strong className="block text-gray-900">International Orders</strong>
                                            <span className="text-sm">Delivery typically takes 7-14 business days, depending on destination customs clearance.</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        {/* International */}
                        <section id="international" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                                    <Globe size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">4. International Shipping</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    We ship to over 50 countries worldwide. International shipping rates are calculated based on the weight and destination of your order.
                                </p>
                                <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 mt-6">
                                    <h4 className="font-bold text-yellow-800 flex items-center gap-2 mb-2">
                                        <AlertCircle size={18} /> Customs & Duties
                                    </h4>
                                    <p className="text-sm text-yellow-700 m-0">
                                        International orders may be subject to import taxes, customs duties, and fees levied by the destination country. These charges are the responsibility of the recipient. We have no control over these charges and cannot predict what they may be.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Tracking */}
                        <section id="tracking" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                    <Package size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">5. Order Tracking</h2>
                            </div>
                            <p className="text-gray-600 mb-6 font-lg">
                                Once your order ships, you will receive a confirmation email containing your tracking number and a link to track your package.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">Track your order now</h4>
                                    <p className="text-sm text-gray-500">Use your Order ID found in your confirmation email.</p>
                                </div>
                                <a href="/account/order-history" className="px-6 py-3 bg-primary text-white rounded-xl font-bold shadow-md hover:shadow-lg hover:bg-primary/90 transition-all text-sm whitespace-nowrap">
                                    Go to My Orders
                                </a>
                            </div>
                        </section>

                        {/* Issues */}
                        <section id="issues" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                                    <AlertCircle size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">6. Lost or Damaged Items</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    In the rare event that your order arrives damaged or is lost in transit, please contact our support team immediately.
                                </p>
                                <ul className="pl-5 space-y-2 mt-4 text-gray-600">
                                    <li><strong>Damaged:</strong> Take photos of the item and packaging and email us within 48 hours of delivery.</li>
                                    <li><strong>Lost:</strong> If your tracking has not updated for 5 business days, please reach out so we can investigate.</li>
                                </ul>
                                <p className="mt-6">
                                    Contact us at <a href="mailto:support@yupi.com" className="text-primary font-bold hover:underline">support@yupi.com</a>.
                                </p>
                            </div>
                        </section>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shipping;

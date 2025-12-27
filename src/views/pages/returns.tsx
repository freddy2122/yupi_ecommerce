"use client";
import React, { useState, useEffect } from "react";
import { RotateCcw, CheckCircle, FileText, DollarSign, XCircle, Menu, X, ChevronRight, HelpCircle } from "lucide-react";

const Returns = () => {
    const [activeSection, setActiveSection] = useState("overview");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const sections = [
        { id: "overview", label: "Returns Overview", icon: <FileText size={18} /> },
        { id: "conditions", label: "Return Conditions", icon: <CheckCircle size={18} /> },
        { id: "process", label: "How to Initiate", icon: <RotateCcw size={18} /> },
        { id: "refunds", label: "Refunds & Processing", icon: <DollarSign size={18} /> },
        { id: "exchanges", label: "Exchanges", icon: <RotateCcw size={18} /> },
        { id: "exceptions", label: "Non-returnable Items", icon: <XCircle size={18} /> },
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
                        Customer Service
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                        Returns & Exchanges
                    </h1>
                    <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        We want you to love what you ordered. If something isn't right, let us make it hassle-free for you. This policy outlines how to return or exchange your items.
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
                            <span>Navigate Policy</span>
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
                                <h2 className="text-2xl font-bold text-gray-900">1. Returns Overview</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    You have <strong>30 days</strong> from the date of delivery to return your item(s). We offer free returns for orders over $50. For orders under $50, a small return shipping fee may apply.
                                </p>
                            </div>
                        </section>

                        {/* Conditions */}
                        <section id="conditions" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                                    <CheckCircle size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">2. Return Conditions</h2>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-gray-900 mb-2">Original Condition</h3>
                                    <p className="text-sm text-gray-600">Items must be unworn, unwashed, and in their original packaging with all tags attached.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-gray-900 mb-2">Proof of Purchase</h3>
                                    <p className="text-sm text-gray-600">A receipt or order number is required to process your return.</p>
                                </div>
                            </div>
                        </section>

                        {/* Process */}
                        <section id="process" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                                    <RotateCcw size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">3. How to Initiate a Return</h2>
                            </div>
                            <ol className="relative border-l border-gray-200 ml-4 space-y-8">
                                <li className="mb-10 ml-6">
                                    <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 ring-4 ring-white text-white font-bold text-sm">
                                        1
                                    </span>
                                    <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900">Visit Returns Center</h3>
                                    <p className="mb-4 text-base font-normal text-gray-500">Go to our <a href="/account/orders" className="text-primary hover:underline">Order History</a> page and select the order you wish to return.</p>
                                </li>
                                <li className="mb-10 ml-6">
                                    <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 ring-4 ring-white text-white font-bold text-sm">
                                        2
                                    </span>
                                    <h3 className="mb-1 text-lg font-semibold text-gray-900">Print Label</h3>
                                    <p className="text-base font-normal text-gray-500">Follow the instructions to generate and print your prepaid shipping label.</p>
                                </li>
                                <li className="ml-6">
                                    <span className="absolute flex items-center justify-center w-8 h-8 bg-primary rounded-full -left-4 ring-4 ring-white text-white font-bold text-sm">
                                        3
                                    </span>
                                    <h3 className="mb-1 text-lg font-semibold text-gray-900">Ship It</h3>
                                    <p className="text-base font-normal text-gray-500">Pack your items securely and drop the package off at any carrier location.</p>
                                </li>
                            </ol>
                        </section>

                        {/* Refunds */}
                        <section id="refunds" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                                    <DollarSign size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">4. Refunds & Processing</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    Once we receive your return, please allow <strong>5-7 business days</strong> for us to process it. Refunds will be issued to your original payment method. Depending on your bank, it may take an additional 3-5 days for the funds to appear in your account.
                                </p>
                            </div>
                        </section>

                        {/* Exchanges */}
                        <section id="exchanges" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                                    <RotateCcw size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">5. Exchanges</h2>
                            </div>
                            <p className="text-gray-600 mb-6 font-lg">
                                Need a different size or color? The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.
                            </p>
                        </section>

                        {/* Exceptions */}
                        <section id="exceptions" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                                    <XCircle size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">6. Non-returnable Items</h2>
                            </div>
                            <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                                <p className="text-red-800 mb-4 font-medium">For hygiene and safety reasons, the following items cannot be returned:</p>
                                <ul className="list-disc pl-5 space-y-2 text-red-700">
                                    <li>Intimate apparel (underwear, swimwear)</li>
                                    <li>Beauty and personal care products (opened)</li>
                                    <li>Gift cards</li>
                                    <li>Final sale items</li>
                                </ul>
                            </div>
                        </section>

                        {/* Help */}
                        <section className="bg-gray-100 rounded-3xl p-8 md:p-12 border border-gray-200 text-center">
                            <HelpCircle size={48} className="mx-auto text-gray-400 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Still have questions?</h2>
                            <p className="text-gray-600 mb-6">Our support team is happy to help you with your return.</p>
                            <a href="/account/contact" className="inline-block px-8 py-3 bg-white text-gray-900 font-bold rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors">
                                Contact Support
                            </a>
                        </section>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Returns;

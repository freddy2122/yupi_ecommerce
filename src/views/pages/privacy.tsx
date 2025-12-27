"use client";
import React, { useState, useEffect } from "react";
import { Shield, Lock, Eye, FileText, Mail, Phone, MapPin, ChevronRight, Menu, X } from "lucide-react";

const Privacy = () => {
    const [activeSection, setActiveSection] = useState("introduction");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const sections = [
        { id: "introduction", label: "Introduction", icon: <FileText size={18} /> },
        { id: "collection", label: "Information Collection", icon: <Eye size={18} /> },
        { id: "usage", label: "How We Use Information", icon: <Shield size={18} /> },
        { id: "security", label: "Data Security", icon: <Lock size={18} /> },
        { id: "cookies", label: "Cookies & Tracking", icon: <FileText size={18} /> },
        { id: "contact", label: "Contact Us", icon: <Mail size={18} /> },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 200; // Offset for header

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
            const offset = 100; // Header height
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
                        Legal
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
                        Privacy Policy
                    </h1>
                    <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        We believe in transparency. Learn how we collect, use, and protect your personal data to ensure a secure shopping experience.
                    </p>
                    <p className="mt-4 text-sm text-gray-400">Last updated: December 26, 2025</p>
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

                    {/* Sidebar Navigation - Desktop Sticky / Mobile Dropdown */}
                    <div className={`lg:w-1/4 lg:block ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
                        <div className="sticky top-24 bg-white rounded-2xl shadow-sm border border-gray-100 p-2 overflow-hidden">
                            <h3 className="hidden lg:block px-4 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                Contents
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

                        {/* Introduction */}
                        <section id="introduction" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                    <FileText size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">1. Introduction</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    Welcome to Yupi Store ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, disclose, and safeguard your data when you visit our website or make a purchase.
                                </p>
                                <p>
                                    By accessing or using our services, you signify that you have read, understood, and agree to our collection, storage, use, and disclosure of your personal information as described in this Privacy Policy and our Terms of Service.
                                </p>
                            </div>
                        </section>

                        {/* Information Collection */}
                        <section id="collection" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                                    <Eye size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">2. Information We Collect</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>We collect several types of information to provide and improve our service to you:</p>
                                <ul className="space-y-4 list-none pl-0">
                                    <li className="flex gap-3">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0"></div>
                                        <span><strong>Personal Identification Information:</strong> Name, email address, phone number, billing address, and shipping address.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0"></div>
                                        <span><strong>Payment Information:</strong> Credit card details, billing address, and transaction history (processed securely by our payment providers).</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0"></div>
                                        <span><strong>Technical Data:</strong> IP address, browser type, device information, and operating system.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0"></div>
                                        <span><strong>Usage Data:</strong> Pages visited, time spent on pages, and other diagnostic data.</span>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        {/* Usage */}
                        <section id="usage" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                                    <Shield size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">3. How We Use Your Information</h2>
                            </div>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-gray-900 mb-2">Order Processing</h3>
                                    <p className="text-sm text-gray-600">To process and deliver your orders, send order confirmations, and provide shipment updates.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-gray-900 mb-2">Customer Support</h3>
                                    <p className="text-sm text-gray-600">To respond to your inquiries, resolve issues, and provide technical assistance.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-gray-900 mb-2">Marketing</h3>
                                    <p className="text-sm text-gray-600">To send you promotional emails, newsletters, and special offers (you can opt-out at any time).</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h3 className="font-bold text-gray-900 mb-2">Improvement</h3>
                                    <p className="text-sm text-gray-600">To analyze usage patterns and improve our website, products, and customer experience.</p>
                                </div>
                            </div>
                        </section>

                        {/* Security */}
                        <section id="security" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                                    <Lock size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">4. Data Security</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    The security of your data is important to us. We implement industry-standard security measures, including SSL encryption and secure payment gateways, to protect your personal information from unauthorized access, alteration, disclosure, or destruction.
                                </p>
                                <p>
                                    However, please be aware that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.
                                </p>
                            </div>
                        </section>

                        {/* Cookies */}
                        <section id="cookies" className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                                    <FileText size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">5. Cookies & Tracking</h2>
                            </div>
                            <div className="prose prose-lg text-gray-600 max-w-none">
                                <p>
                                    We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier.
                                </p>
                                <p>
                                    You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
                                </p>
                            </div>
                        </section>

                        {/* Contact */}
                        <section id="contact" className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10 scroll-mt-24">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-3 bg-white text-primary rounded-xl shadow-sm">
                                    <Mail size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">6. Contact Us</h2>
                            </div>
                            <p className="text-lg text-gray-600 mb-8">
                                If you have any questions about this Privacy Policy, please contact us:
                            </p>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                                    <div className="w-12 h-12 bg-gray-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Mail size={20} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                                    <a href="mailto:support@yupi.com" className="text-sm text-gray-500 hover:text-primary transition-colors">support@yupi.com</a>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                                    <div className="w-12 h-12 bg-gray-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Phone size={20} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                                    <a href="tel:+15551234567" className="text-sm text-gray-500 hover:text-primary transition-colors">+1 (555) 123-4567</a>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                                    <div className="w-12 h-12 bg-gray-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                        <MapPin size={20} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-1">Address</h3>
                                    <span className="text-sm text-gray-500">123 Yupi Avenue, NY</span>
                                </div>
                            </div>
                        </section>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Privacy;

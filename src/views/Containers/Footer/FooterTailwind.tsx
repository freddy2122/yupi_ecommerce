import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { toast } from 'react-toastify';
import { fetchSiteSettings } from '@/services/apiService';

const FooterTailwind = () => {
    const [email, setEmail] = useState("");
    const [settings, setSettings] = useState({
        phone: "+1 (555) 123-4567",
        address: "123 Yupi Avenue, Market City, NY 10001, USA",
        email: "support@yupi.com",
        siteName: "Yupi Store",
        facebook: "",
        instagram: "",
        twitter: "",
        youtube: ""
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const data = await fetchSiteSettings();
                if (data) {
                    setSettings(prev => ({
                        ...prev,
                        phone: data.phone || prev.phone,
                        address: data.address || prev.address,
                        email: data.email || prev.email,
                        siteName: data.siteName || prev.siteName,
                        facebook: (data as any).facebook || prev.facebook,
                        instagram: (data as any).instagram || prev.instagram,
                        twitter: (data as any).twitter || prev.twitter,
                        youtube: (data as any).youtube || prev.youtube
                    }));
                }
            } catch (error) {
                console.error("Failed to fetch site settings", error);
            }
        };
        fetchSettings();
    }, []);

    const handleSubscribe = async () => {
        if (!email) {
            toast.error("Please enter a valid email address.");
            return;
        }

        try {
            const baseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1").replace(/\/$/, "");
            const res = await fetch(`${baseUrl}/newsletter`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });

            if (res.ok) {
                toast.success("Subscribed successfully!");
                setEmail("");
            } else {
                toast.error("Failed to subscribe. Please try again.");
            }
        } catch (error) {
            console.error("Newsletter error:", error);
            toast.error("Something went wrong.");
        }
    };

    return (
        <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="mb-14 overflow-hidden rounded-2xl bg-secondary">
                    <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-5">
                            <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">Newsletter</h3>
                            <p className="mt-1 text-sm font-medium text-white/80">
                                Reçois nos nouveautés, offres et conseils directement par email.
                            </p>
                        </div>
                        <div className="lg:col-span-7">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                                <div className="flex-1">
                                    <input
                                        type="email"
                                        name="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Votre email"
                                        className="h-12 w-full rounded-full bg-white px-4 text-sm font-medium text-neutral-900 placeholder:text-neutral-500 ring-1 ring-white/30 outline-none transition focus:ring-2 focus:ring-white"
                                        autoComplete="email"
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={handleSubscribe}
                                    className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-secondary shadow-sm ring-1 ring-white/20 transition hover:bg-white/90"
                                >
                                    S’abonner
                                </button>
                            </div>
                            <p className="mt-2 text-xs font-medium text-white/70">
                                En vous abonnant, vous acceptez de recevoir nos emails. Vous pouvez vous désinscrire à tout moment.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Column 1: Brand & About */}
                    <div className="space-y-6">
                        <Image src="/Detox-Health-Cap.png" alt="Yupi Logo" width={110} height={40} className="mb-4" />
                        <p className="text-gray-500 text-sm leading-relaxed">
                            We offer a curated selection of premium products designed to elevate your lifestyle. Quality, sustainability, and customer satisfaction are at our core.
                        </p>
                        <div className="flex space-x-4">
                            <a href={settings.facebook || "#"} className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href={settings.twitter || "#"} className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href={settings.instagram || "#"} className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href={settings.youtube || "#"} className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link href="/" className="text-gray-500 hover:text-primary transition-colors text-sm">Home</Link></li>
                            <li><Link href="/collections/no-sidebar" className="text-gray-500 hover:text-primary transition-colors text-sm">Shop</Link></li>
                            <li><Link href="/about" className="text-gray-500 hover:text-primary transition-colors text-sm">About Us</Link></li>
                            <li><Link href="/account/contact" className="text-gray-500 hover:text-primary transition-colors text-sm">Contact</Link></li>
                            <li><Link href="/faq" className="text-gray-500 hover:text-primary transition-colors text-sm">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Customer Service */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-6">Customer Service</h4>
                        <ul className="space-y-3">
                            <li><Link href="/account/dashboard" className="text-gray-500 hover:text-primary transition-colors text-sm">My Account</Link></li>
                            <li><Link href="/account/order-history" className="text-gray-500 hover:text-primary transition-colors text-sm">Track Order</Link></li>
                            <li><Link href="/pages/returns" className="text-gray-500 hover:text-primary transition-colors text-sm">Returns & Exchanges</Link></li>
                            <li><Link href="/pages/shipping" className="text-gray-500 hover:text-primary transition-colors text-sm">Shipping Info</Link></li>
                            <li><Link href="/pages/privacy" className="text-gray-500 hover:text-primary transition-colors text-sm">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-gray-500 text-sm">
                                <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                                <span>{settings.address}</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-500 text-sm">
                                <Phone size={18} className="shrink-0 text-primary" />
                                <span>{settings.phone}</span>
                            </li>
                            <li className="flex items-center space-x-3 text-gray-500 text-sm">
                                <Mail size={18} className="shrink-0 text-primary" />
                                <span>{settings.email}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} {settings.siteName}. All rights reserved.
                    </p>
                    <div className="flex space-x-2">
                        {/* Payment Icons Placeholder - Simplified for clean look */}
                        <div className="bg-white border border-gray-100 px-2 py-1 rounded">
                            <span className="text-xs font-bold text-gray-400">VISA</span>
                        </div>
                        <div className="bg-white border border-gray-100 px-2 py-1 rounded">
                            <span className="text-xs font-bold text-gray-400">MC</span>
                        </div>
                        <div className="bg-white border border-gray-100 px-2 py-1 rounded">
                            <span className="text-xs font-bold text-gray-400">PAYPAL</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterTailwind;

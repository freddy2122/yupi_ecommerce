"use client";

import { useState, useEffect, useContext } from 'react';
import { Search, ShoppingCart, Heart, User, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { CartContext } from "@/helpers/cart/cart.context";
import { WishlistContext } from "@/helpers/wishlist/wish.context";

const HeaderTailwind = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const { cartItems } = useContext(CartContext);
    const { wishlistItems } = useContext(WishlistContext);

    const cartCount = Array.isArray(cartItems) ? cartItems.length : 0;
    const wishlistCount = Array.isArray(wishlistItems) ? wishlistItems.length : 0;

    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Categories', href: '/collections/categories' },
        { label: 'Products', href: '/collections/no-sidebar' },
        { label: 'Blog', href: '/blog/no-sidebar' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (

        <header className={`sticky top-0 left-0 w-full z-50 bg-white transition-all duration-300 ${isScrolled ? 'shadow-md py-2' : 'border-b border-gray-100 py-4'}`}>
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between">

                    {/* Mobile Menu Button - Moved to left for better UX on mobile */}
                    <div className="lg:hidden flex items-center">
                        <button
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors mr-2"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                        {/* Search Icon Mobile */}
                        <button className="p-2 hover:bg-gray-100 rounded-full md:hidden">
                            <Search size={20} className="text-gray-700" />
                        </button>
                    </div>

                    {/* Logo - Centered on Mobile if needed, but left is standard */}
                    <div className="flex-shrink-0">
                        <Link href="/">
                            <Image
                                src="/Detox-Health-Cap.png"
                                alt="Logo"
                                width={120}
                                height={60}
                                className="h-8 w-auto md:h-12 object-contain"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`font-medium transition-colors uppercase text-sm tracking-wide ${isActive ? 'text-primary' : 'text-gray-700 hover:text-primary'
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Icons & Actions */}
                    <div className="flex items-center space-x-1 md:space-x-4">

                        {/* Search (Desktop) */}
                        <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full group focus-within:ring-2 ring-primary/20 transition-all">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="bg-transparent border-none outline-none text-sm w-32 group-focus-within:w-48 transition-all"
                            />
                            <Search size={18} className="text-gray-500" />
                        </div>

                        <Link
                            href="/account/login"
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors relative hidden sm:block"
                            aria-label="Account"
                        >
                            <User size={22} className="text-gray-700" />
                        </Link>

                        <Link
                            href="/account/wishlist"
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                            aria-label="Wishlist"
                        >
                            <Heart size={22} className="text-gray-700" />
                            <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                                {wishlistCount}
                            </span>
                        </Link>

                        <Link
                            href="/account/cart"
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                            aria-label="Cart"
                        >
                            <ShoppingCart size={22} className="text-gray-700" />
                            <span className="absolute top-0 right-0 bg-secondary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        </Link>
                    </div>

                </div>
            </div>

            {/* Mobile Menu Drawer (Slide down) */}
            <div className={`lg:hidden overflow-hidden transition-all duration-300 bg-white border-b border-gray-100 ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                    {/* Mobile Search - Visible inside menu if not on top bar */}
                    <div className="flex items-center bg-gray-50 px-4 py-3 rounded-lg">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent border-none outline-none text-sm w-full"
                        />
                        <Search size={18} className="text-gray-500" />
                    </div>

                    <nav className="flex flex-col space-y-2">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`font-medium py-3 border-b border-gray-50 last:border-0 px-2 rounded-lg transition-colors ${isActive
                                            ? 'text-primary bg-gray-50'
                                            : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default HeaderTailwind;

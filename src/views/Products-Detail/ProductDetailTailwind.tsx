import React, { useState, useContext, useEffect } from 'react';
import Image from 'next/image';
import { ShoppingCart, Heart, Star, Truck, RefreshCw, ShieldCheck } from 'lucide-react';
import { CartContext } from '@/helpers/cart/cart.context';
import { WishlistContext } from '@/helpers/wishlist/wish.context';
import { CurrencyContext } from '@/helpers/currency/CurrencyContext';
import { resolveImageSrc } from '@/services/apiService';

interface ProductDetailProps {
    item: any;
}

const ProductDetailTailwind: React.FC<ProductDetailProps> = ({ item }) => {
    const { addToCart } = useContext(CartContext);
    const { addToWish } = useContext(WishlistContext);
    const { selectedCurr } = useContext(CurrencyContext);
    const { symbol, value } = selectedCurr;

    const [activeImage, setActiveImage] = useState<string>('');
    const [qty, setQty] = useState(1);
    const [selectedColor, setSelectedColor] = useState<any>(null);
    const [selectedSize, setSelectedSize] = useState<string>('');

    // Initialize defaults
    useEffect(() => {
        if (item) {
            setActiveImage(resolveImageSrc(item.imgCover || item.images?.[0]?.src || item.images?.[0]));

            // Extract variants if available
            if (item.variants && item.variants.length > 0) {
                // Find unique colors
                const colors = item.variants.filter((v: any, i: number, self: any[]) =>
                    i === self.findIndex((t: any) => t.color === v.color)
                );
                if (colors.length > 0) setSelectedColor(colors[0]);

                // Find unique sizes
                const sizes = item.variants.filter((v: any, i: number, self: any[]) =>
                    i === self.findIndex((t: any) => t.size === v.size)
                );
                if (sizes.length > 0) setSelectedSize(sizes[0].size);
            }
        }
    }, [item]);


    if (!item) return <div>Loading...</div>;

    const price = (item.price * value).toFixed(2);
    const discountPrice = item.discount ? ((item.price - (item.price * item.discount / 100)) * value).toFixed(2) : null;

    const images = item.images ? [item.imgCover, ...item.images].filter(Boolean) : [];

    // Extract unique variants
    const uniqueColors = item.variants ? item.variants.filter((v: any, i: number, self: any[]) =>
        i === self.findIndex((t: any) => t.color === v.color && v.color)
    ) : [];

    const uniqueSizes = item.variants ? item.variants.filter((v: any, i: number, self: any[]) =>
        i === self.findIndex((t: any) => t.size === v.size && v.size)
    ) : [];


    const handleQtyChange = (val: number) => {
        if (val < 1) return;
        if (val > item.stock) return;
        setQty(val);
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Column: Image Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                        <Image
                            src={resolveImageSrc(activeImage)}
                            alt={item.title}
                            fill
                            className="object-contain p-4"
                            priority
                        />
                        {item.discount > 0 && (
                            <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                                -{item.discount}%
                            </span>
                        )}
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
                        {images.map((img: any, i: number) => {
                            const src = resolveImageSrc(img?.src || img);
                            return (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(src)}
                                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === src ? 'border-primary ring-2 ring-primary/20' : 'border-transparent hover:border-gray-200'}`}
                                >
                                    <Image src={src} alt="" fill className="object-cover" />
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Right Column: Product Info */}
                <div className="flex flex-col h-full">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-poppins">{item.title}</h1>

                    <div className="flex items-center space-x-4 mb-6">
                        <div className="flex text-yellow-400">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                        </div>
                        <span className="text-gray-400 text-sm border-l border-gray-200 pl-4">120 Reviews</span>
                        <span className="text-green-500 text-sm font-medium bg-green-50 px-2 py-0.5 rounded-full">
                            {item.stock > 0 ? "In Stock" : "Out of Stock"}
                        </span>
                    </div>

                    <div className="flex items-end space-x-3 mb-8">
                        <span className="text-4xl font-bold text-primary">{symbol}{price}</span>
                        {discountPrice && (
                            <span className="text-xl text-gray-400 line-through mb-1">{symbol}{item.price}</span>
                        )}
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-8 border-b border-gray-100 pb-8">
                        {item.description}
                    </p>

                    {/* Variants */}
                    <div className="space-y-6 mb-8">
                        {uniqueColors.length > 0 && (
                            <div>
                                <span className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Color</span>
                                <div className="flex flex-wrap gap-3">
                                    {uniqueColors.map((v: any, i: number) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedColor(v)}
                                            className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor?.color === v.color ? 'border-primary ring-2 ring-primary/20 scale-110' : 'border-gray-200 hover:scale-110'}`}
                                            style={{ backgroundColor: v.color }}
                                            title={v.color}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {uniqueSizes.length > 0 && (
                            <div>
                                <span className="block text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Size</span>
                                <div className="flex flex-wrap gap-2">
                                    {uniqueSizes.map((v: any, i: number) => (
                                        <button
                                            key={i}
                                            onClick={() => setSelectedSize(v.size)}
                                            className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${selectedSize === v.size ? 'border-primary bg-primary text-white' : 'border-gray-200 text-gray-600 hover:border-primary'}`}
                                        >
                                            {v.size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8 border-b border-gray-100 pb-8">
                        <div className="flex items-center border border-gray-200 rounded-full w-max">
                            <button onClick={() => handleQtyChange(qty - 1)} className="px-4 py-3 text-gray-500 hover:text-primary">-</button>
                            <span className="w-12 text-center font-bold text-gray-900">{qty}</span>
                            <button onClick={() => handleQtyChange(qty + 1)} className="px-4 py-3 text-gray-500 hover:text-primary">+</button>
                        </div>

                        <button
                            onClick={() => addToCart(item, qty)}
                            className="flex-1 bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                        >
                            <ShoppingCart size={20} />
                            Add to Cart
                        </button>

                        <button
                            onClick={() => addToWish(item)}
                            className="p-3 border border-gray-200 text-gray-500 rounded-full hover:bg-gray-50 hover:text-red-500 transition-colors"
                            title="Add to Wishlist"
                        >
                            <Heart size={20} />
                        </button>
                    </div>

                    {/* Features / Trust Badges */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3">
                            <Truck className="text-primary" size={24} />
                            <div className="text-xs">
                                <span className="block font-bold text-gray-900">Free Shipping</span>
                                <span className="text-gray-500">On all orders over $100</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <RefreshCw className="text-primary" size={24} />
                            <div className="text-xs">
                                <span className="block font-bold text-gray-900">30 Days Return</span>
                                <span className="text-gray-500">No questions asked</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="text-primary" size={24} />
                            <div className="text-xs">
                                <span className="block font-bold text-gray-900">Secure Checkout</span>
                                <span className="text-gray-500">100% Protected Payment</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetailTailwind;

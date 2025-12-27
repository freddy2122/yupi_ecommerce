"use client";

import React, { useContext, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart, Eye, Repeat } from 'lucide-react';
import { CartContext } from '@/helpers/cart/cart.context';
import { WishlistContext } from '@/helpers/wishlist/wish.context';
import { CompareContext } from '@/helpers/compare/compare.context';
import { CurrencyContext } from '@/helpers/currency/CurrencyContext';
import { resolveImageSrc } from '@/services/apiService';

interface ProductCardProps {
    product: any;
    symbol?: string; // Optional, usually context provides it
}

const ProductCardTailwind: React.FC<ProductCardProps> = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const { addToWish } = useContext(WishlistContext);
    const { addToCompare } = useContext(CompareContext);
    const currencyContext = useContext(CurrencyContext) as any;
    const selectedCurr = currencyContext?.selectedCurr ?? { symbol: '$', value: 1 };
    const { symbol, value } = selectedCurr;

    const productId = product?._id ?? product?.id;
    const productSlug = typeof product?.title === "string" && product.title.trim().length > 0
        ? product.title.trim().replace(/\s+/g, "-").toLowerCase()
        : "product";
    const productDetailsHref = productId ? `/product-details/${String(productId)}-${productSlug}` : "/product-details";

    const [isHovered, setIsHovered] = useState(false);

    // Calculate price based on currency
    const price = (product.price * value).toFixed(2);
    const discountPrice = product.discount ? ((product.price - (product.price * product.discount / 100)) * value).toFixed(2) : null;
    const imageSrc = resolveImageSrc(product.images?.[0]?.src || product.images?.[0] || product.imgCover || '/images/pro3/1.jpg'); // Fallback
    const imageHover = resolveImageSrc(product.images?.[1]?.src || product.images?.[1] || product.imgCover || imageSrc);

    return (
        <div
            className="group relative bg-white rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-100 flex flex-col h-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-50">
                <Link href={productDetailsHref}>
                    <Image
                        src={isHovered ? imageHover : imageSrc}
                        alt={product.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </Link>

                {/* badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.new && (
                        <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-wider">
                            New
                        </span>
                    )}
                    {product.discount > 0 && (
                        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                            -{product.discount}%
                        </span>
                    )}
                </div>

                {/* Action Buttons (Slide Up on Hover) */}
                <div className={`absolute bottom-4 left-0 right-0 flex justify-center space-x-3 transition-all duration-300 transform ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                    <button
                        onClick={() => addToCart(product)}
                        className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg text-gray-700 hover:bg-primary hover:text-white transition-all hover:scale-110"
                        title="Add to Cart"
                    >
                        <ShoppingCart size={18} />
                    </button>
                    <button
                        onClick={() => addToWish(product)}
                        className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg text-gray-700 hover:bg-red-500 hover:text-white transition-all hover:scale-110"
                        title="Add to Wishlist"
                    >
                        <Heart size={18} />
                    </button>
                    {/* <button
                        onClick={() => { }}
                        className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-lg text-gray-700 hover:bg-black hover:text-white transition-all hover:scale-110"
                        title="Quick View"
                    >
                        <Eye size={18} />
                    </button> */}
                </div>
            </div>

            {/* Product Info */}
            <div className="p-4 flex flex-col flex-grow">
                <Link href={productDetailsHref} className="block mb-2">
                    <h3 className="text-gray-800 font-medium text-base line-clamp-1 hover:text-primary transition-colors" title={product.title}>
                        {product.title}
                    </h3>
                </Link>

                <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-primary font-bold text-lg">{symbol}{price}</span>
                        {discountPrice && (
                            <span className="text-gray-400 text-xs line-through">{symbol}{product.price}</span>
                        )}
                    </div>

                    <div className="flex">
                        {[1, 2, 3, 4, 5].map(i => (
                            <span key={i} className={`w-2 h-2 rounded-full mx-0.5 ${i <= (product.rating || 4) ? 'bg-yellow-400' : 'bg-gray-200'}`}></span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCardTailwind;

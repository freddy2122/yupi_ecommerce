/* eslint-disable @next/next/no-img-element */
import React, { useContext, useState, useEffect } from "react";
import { NextPage } from "next";
import { FilterContext } from "../../helpers/filter/filter.context";
import { CartContext } from "../../helpers/cart/cart.context";
import { WishlistContext } from "../../helpers/wishlist/wish.context";
import ProductBox from "../layouts/widgets/Product-Box/productbox";
import { Loader, Grid, List, ChevronDown } from "lucide-react";
import { fetchAllProductsPaged, fetchFilteredProductsPaged, resolveImageSrc } from "@/services/apiService";

interface CollectionProps {
    cols?: string;
}

const CollectionNoSidebarTailwind: NextPage<CollectionProps> = ({ cols = "grid-cols-4" }) => {
    const { selectedCategory, selectedBrands, selectedColor, selectedPrice } = useContext(FilterContext);
    const { addToCart } = useContext(CartContext);
    const { addToWish } = useContext(WishlistContext);

    const [grid, setGrid] = useState<string>("grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4");
    const [sortBy, setSortBy] = useState("ASC_ORDER");
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const limit = 12;

    useEffect(() => {
        setPage(1);
        loadProducts(1, true); // Reset to first page on filter change
    }, [selectedCategory, selectedBrands, selectedColor, selectedPrice, sortBy]);

    const loadProducts = async (currentPage = page, reset = false) => {
        if (reset) {
            setLoading(true);
            setProducts([]);
        } else {
            setLoadingMore(true);
        }

        try {
            const params: any = {
                limit: limit,
                page: currentPage
            };

            if (sortBy) params.sort = sortBy;
            if (selectedCategory) params.category = selectedCategory;
            if (selectedBrands && selectedBrands.length > 0) params.brand = selectedBrands[0]; // Example: API might take single brand or comma-sep
            if (selectedColor) params.color = selectedColor;
            if (selectedPrice.min > 0) params.minPrice = selectedPrice.min;
            if (selectedPrice.max < 10000) params.maxPrice = selectedPrice.max;

            const hasFilters = !!(selectedCategory || selectedBrands?.length > 0 || selectedColor || selectedPrice.min > 0 || selectedPrice.max < 10000);

            let rawProducts: any[] = [];
            let totalCount = 0;

            if (hasFilters) {
                const res = await fetchFilteredProductsPaged(params);
                rawProducts = Array.isArray(res.items) ? res.items : [];
                totalCount = Number(res.total || 0);
            } else {
                const res = await fetchAllProductsPaged(params);
                rawProducts = Array.isArray(res.items) ? res.items : [];
                totalCount = Number(res.total || 0);
            }

            // Map API data to UI component structure
            const mappedProducts = rawProducts.map((p: any) => ({
                ...p,
                id: p._id || p.id,
                newLabel: p.new || p.newLabel,
                sale: p.sale,
                price: p.price,
                discount: p.discount,
                title: p.title,
                imgCover: resolveImageSrc(p.imgCover || (p.images && p.images[0]?.src) || (p.images && p.images[0]) || ""),
                images: p.images ? p.images.map((img: any) => typeof img === 'string' ? { src: img } : img) : [],
                stock: p.stock || p.quantity
            }));

            if (reset) {
                setProducts(mappedProducts);
            } else {
                setProducts(prev => [...prev, ...mappedProducts]);
            }

            setTotal(totalCount);

        } catch (error) {
            console.error("Failed to load products:", error);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    const handleLoadMore = () => {
        const nextPage = page + 1;
        setPage(nextPage);
        loadProducts(nextPage, false);
    };

    return (
        <div className="min-h-screen bg-white font-sans">
            {/* Header Section */}
            <div className="bg-gray-50 py-12 md:py-20 mb-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Shop Collection</h1>
                    <div className="text-gray-500 flex items-center justify-center gap-2 text-sm">
                        <span>Home</span>
                        <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                        <span className="text-gray-900 font-medium">All Products</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 pb-20 max-w-[1600px]">
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 pb-6 border-b border-gray-100 gap-4">
                    <div className="text-gray-500 text-sm font-medium">
                        Showing <span className="text-gray-900 font-bold">{products.length}</span> Results
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Sort Dropdown */}
                        <div className="relative group">
                            <select
                                className="appearance-none bg-white border border-gray-200 text-gray-700 py-2.5 pl-4 pr-10 rounded-lg cursor-pointer focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 hover:border-gray-300 transition-colors text-sm font-medium"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="ASC_ORDER">Alphabetical A-Z</option>
                                <option value="DESC_ORDER">Alphabetical Z-A</option>
                                <option value="LOW_TO_HIGH">Price: Low to High</option>
                                <option value="HIGH_TO_LOW">Price: High to Low</option>
                                <option value="NEWEST">Newest Arrivals</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>

                        {/* View Switcher */}
                        <div className="hidden md:flex bg-gray-100 p-1 rounded-lg">
                            <button
                                onClick={() => setGrid("grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4")}
                                className={`p-2 rounded-md transition-all ${grid.includes("grid-cols-4") ? "bg-white shadow-sm text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
                            >
                                <Grid size={18} />
                            </button>
                            <button
                                onClick={() => setGrid("grid-cols-1 md:grid-cols-2")}
                                className={`p-2 rounded-md transition-all ${grid.includes("md:grid-cols-2") && !grid.includes("grid-cols-3") ? "bg-white shadow-sm text-gray-900" : "text-gray-400 hover:text-gray-600"}`}
                            >
                                <List size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div className="flex justify-center py-40">
                        <Loader className="animate-spin text-gray-300" size={40} />
                    </div>
                ) : (
                    <>
                        <div className={`grid ${grid} gap-x-8 gap-y-12`}>
                            {products.map((product, i) => (
                                <div key={i} className="group">
                                    <ProductBox
                                        {...product}
                                        item={product}
                                        addCart={() => addToCart(product)}
                                        addWish={() => addToWish(product)}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Empty State */}
                        {products.length === 0 && (
                            <div className="text-center py-20">
                                <h3 className="text-xl font-bold text-gray-900">No Products Found</h3>
                                <p className="text-gray-500 mt-2">Try adjusting your filters.</p>
                            </div>
                        )}

                        {/* Pagination */}
                        {products.length > 0 && products.length < total && (
                            <div className="mt-20 flex justify-center">
                                <button
                                    onClick={handleLoadMore}
                                    disabled={loadingMore}
                                    className="px-10 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-transform hover:scale-[1.02] shadow-lg flex items-center gap-3 disabled:opacity-70"
                                >
                                    {loadingMore && <Loader className="animate-spin" size={18} />}
                                    {loadingMore ? "Loading..." : "Load More Products"}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default CollectionNoSidebarTailwind;

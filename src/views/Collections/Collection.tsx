/* eslint-disable @next/next/no-img-element */
import { NextPage } from "next";
import React, { useContext, useState, useEffect } from "react";
import { Skeleton } from "../../common/skeleton";
import { CartContext } from "../../helpers/cart/cart.context";
import { FilterContext } from "../../helpers/filter/filter.context";
import { WishlistContext } from "../../helpers/wishlist/wish.context";
import ProductBox from "../layouts/widgets/Product-Box/productbox";
import { fetchAllProductsPaged, fetchFilteredProducts, Product } from "@/services/apiService";

type CollectionProps = {
  cols: string;
  layoutList?: string;
};

const Collection: NextPage<CollectionProps> = ({ cols, layoutList = "" }) => {
  const { selectedCategory, selectedBrands, selectedColor, selectedPrice, setSelectedColor, setSelectedBrands, setLeftSidebarOpen, leftSidebarOpen } = useContext(FilterContext);
  const { addToCart } = React.useContext(CartContext);
  const { addToWish } = React.useContext(WishlistContext);
  // const { addToCompare } = React.useContext(CompareContext);

  const isTailwindCols = typeof cols === "string" && cols.includes("grid-cols");
  const [grid, setGrid] = useState<string>(() => (isTailwindCols ? cols : cols));
  const [sortBy, setSortBy] = useState("ASC_ORDER");
  const [pageLimit, setPageLimit] = useState(10);
  const [layout, setLayout] = useState(layoutList);
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
    loadProducts();
  }, [selectedCategory, selectedBrands, selectedColor, selectedPrice, sortBy, pageLimit]);

  const sortProducts = (products: Product[], sortType: string): Product[] => {
    const sorted = [...products];
    switch (sortType) {
      case 'HIGH_TO_LOW':
        return sorted.sort((a, b) => b.price - a.price);
      case 'LOW_TO_HIGH':
        return sorted.sort((a, b) => a.price - b.price);
      case 'NEWEST':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'DESC_ORDER':
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      case 'ASC_ORDER':
      default:
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
  };

  const loadProducts = async () => {
    setLoading(true);
    try {
      let result: Product[];
      let totalCount = 0;
      
      // Check if any filters are applied
      const hasFilters = selectedCategory || selectedBrands?.length > 0 || selectedColor || 
                        selectedPrice.min > 0 || selectedPrice.max < 10000;
      
      if (hasFilters) {
        const filters: any = {};
        if (selectedCategory) filters.category = selectedCategory;
        if (selectedBrands?.length > 0) filters.brand = selectedBrands.join(',');
        if (selectedColor) filters.color = selectedColor;
        if (selectedPrice.min > 0) filters.minPrice = selectedPrice.min;
        if (selectedPrice.max < 10000) filters.maxPrice = selectedPrice.max;
        
        result = await fetchFilteredProducts(filters);
        totalCount = Array.isArray(result) ? result.length : 0;
      } else {
        const res = await fetchAllProductsPaged({ limit: pageLimit, page: 1 });
        result = (Array.isArray(res.items) ? res.items : []) as unknown as Product[];
        totalCount = Number(res.total || 0);
      }
      
      // Apply sorting
      const sortedProducts = sortProducts(result, sortBy);
      
      setProducts(sortedProducts);
      setTotal(totalCount);
      setHasMore(sortedProducts.length < totalCount);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePagination = async () => {
    setIsLoading(true);
    try {
      const nextPage = page + 1;
      const res = await fetchAllProductsPaged({ limit: pageLimit, page: nextPage });
      const newProducts = (Array.isArray(res.items) ? res.items : []) as unknown as Product[];
      const sortedProducts = sortProducts(newProducts, sortBy);
      const newTotal = Number(res.total || 0);
      setTotal(newTotal);
      setPage(nextPage);
      setProducts((prev) => {
        const combined = [...prev, ...sortedProducts];
        setHasMore(combined.length < newTotal);
        return combined;
      });
    } catch (error) {
      console.error('Failed to load more products:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const removeBrand = (val: any) => {
    const temp = [...selectedBrands];
    temp.splice(selectedBrands.indexOf(val), 1);
    setSelectedBrands(temp);
  };

  const removeColor = () => {
    setSelectedColor("");
  };

  return (
    <div className="w-full">
      <div className="w-full">
        <div className="w-full">
          {/* <CollectionBanner /> */}
          <div className="w-full">
            <div className="mb-4">
              <div className="flex flex-wrap items-center gap-2">
                {!!selectedBrands?.length &&
                  selectedBrands.map((brand: any, i: number) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => removeBrand(brand)}
                      className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700 hover:border-gray-300"
                    >
                      <span>{brand}</span>
                      <span className="text-gray-400">×</span>
                    </button>
                  ))}
                {!!selectedColor.length && (
                  <button
                    type="button"
                    onClick={removeColor}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700 hover:border-gray-300"
                  >
                    <span>{selectedColor}</span>
                    <span className="text-gray-400">×</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 md:hidden"
                  onClick={() => {
                    setLeftSidebarOpen(!leftSidebarOpen);
                  }}
                >
                  <i className="fa fa-filter" aria-hidden="true"></i>
                  Filter
                </button>

                <div className="text-sm text-gray-600">
                  {!loading ? `Showing Products 1-${products.length} of ${total}` : "loading"} Result
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Grid view"
                      className={`rounded-lg border px-3 py-2 text-sm ${layout !== "list-view" ? "border-gray-900 bg-gray-900 text-white" : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"}`}
                      onClick={() => {
                        setLayout("");
                        setGrid(isTailwindCols ? cols : cols);
                      }}
                    >
                      <i className="fa fa-th" aria-hidden="true"></i>
                    </button>
                    <button
                      type="button"
                      aria-label="List view"
                      className={`rounded-lg border px-3 py-2 text-sm ${layout === "list-view" ? "border-gray-900 bg-gray-900 text-white" : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"}`}
                      onClick={() => {
                        setLayout("list-view");
                        setGrid(isTailwindCols ? "grid-cols-1" : "col-lg-12");
                      }}
                    >
                      <i className="fa fa-list-ul" aria-hidden="true"></i>
                    </button>
                  </div>

                  <div className={`${layout === "list-view" ? "pointer-events-none opacity-0" : "opacity-100"} hidden md:flex items-center gap-2`}>
                    <button
                      type="button"
                      onClick={() => setGrid(isTailwindCols ? "grid-cols-2" : "col-lg-6")}
                      className="rounded-lg border border-gray-200 bg-white px-2 py-2 hover:bg-gray-50"
                      aria-label="2 per row"
                    >
                      <img src="/images/category/icon/2.png" alt="" className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGrid(isTailwindCols ? "grid-cols-3" : "col-lg-4")}
                      className="rounded-lg border border-gray-200 bg-white px-2 py-2 hover:bg-gray-50"
                      aria-label="3 per row"
                    >
                      <img src="/images/category/icon/3.png" alt="" className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGrid(isTailwindCols ? "grid-cols-4" : "col-lg-3")}
                      className="rounded-lg border border-gray-200 bg-white px-2 py-2 hover:bg-gray-50"
                      aria-label="4 per row"
                    >
                      <img src="/images/category/icon/4.png" alt="" className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700"
                      value={pageLimit}
                      onChange={(e) => setPageLimit(parseInt(e.target.value))}
                    >
                      <option value="10">10 Products Par Page</option>
                      <option value="15">15 Products Par Page</option>
                      <option value="20">20 Products Par Page</option>
                    </select>
                    <select
                      className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                    >
                      <option value="ASC_ORDER">Name A-Z</option>
                      <option value="DESC_ORDER">Name Z-A</option>
                      <option value="LOW_TO_HIGH">Price Low to High</option>
                      <option value="HIGH_TO_LOW">Price High to Low</option>
                      <option value="NEWEST">Newest First</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="w-full">
              {loading ? (
                <Skeleton />
              ) : products.length === 0 ? (
                <div className="w-full rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                  <img src={`/images/empty-search.jpg`} className="mx-auto mb-4 max-w-[260px]" alt="" />
                  <h3 className="text-lg font-semibold text-gray-900">No Products Found</h3>
                  <p className="mt-1 text-sm text-gray-600">Try adjusting your filters or search criteria.</p>
                </div>
              ) : layout === "list-view" ? (
                <div className="ratio_asos flex flex-col gap-4">
                  {products.map((item: any, i: any) => (
                    <div key={i} className="w-full">
                      <div className="product rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                        <ProductBox newLabel={item.new} {...item} layout={layout} item={item} addWish={() => addToWish(item)} addCart={() => addToCart(item)} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : isTailwindCols ? (
                <div className={`ratio_asos grid ${grid} gap-4`}>
                  {products.map((item: any, i: any) => (
                    <div key={i} className="w-full">
                      <div className="product rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                        <ProductBox newLabel={item.new} {...item} layout={layout} item={item} addWish={() => addToWish(item)} addCart={() => addToCart(item)} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="row">
                  {products.map((item: any, i: any) => (
                    <div className={grid} key={i}>
                      <div className="product">
                        <div>
                          <ProductBox newLabel={item.new} {...item} layout={layout} item={item} addWish={() => addToWish(item)} addCart={() => addToCart(item)} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className="mt-6 flex w-full justify-center">
              {hasMore && products.length > 0 && (
                <button
                  type="button"
                  onClick={() => handlePagination()}
                  className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-black disabled:opacity-60"
                  disabled={isLoading}
                >
                  {isLoading && (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  )}
                  Load More
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collection;

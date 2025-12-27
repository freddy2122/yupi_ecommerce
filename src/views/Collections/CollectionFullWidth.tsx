/* eslint-disable @next/next/no-img-element */
import React, { useContext, useState } from "react";
import { useQuery, gql } from "@apollo/client";
import { FilterContext } from "../../helpers/filter/filter.context";
import { ShoppingBag, Heart, Search, ChevronLeft, ChevronRight, Loader } from "lucide-react";
import Link from "next/link";
import ContentLoader from "react-content-loader";
import { resolveImageSrc } from "@/services/apiService";

const GET_PRODUCTS = gql`
  query getProducts($type: CategoryType!, $priceMax: Int, $priceMin: Int, $color: String, $brand: [String], $limit: Int, $indexFrom: Int, $sortBy: SortBy) {
    products(type: $type, priceMax: $priceMax, priceMin: $priceMin, color: $color, brand: $brand, limit: $limit, indexFrom: $indexFrom, sortBy: $sortBy) {
      total
      hasMore
      items {
        id
        title
        price
        images {
          src
          alt
        }
      }
    }
  }
`;

const ProductLoader = () => (
  <ContentLoader height={400} speed={2} backgroundColor="#f3f3f3" foregroundColor="#ecebeb" className="w-full h-full rounded-2xl">
    <rect x="0" y="0" rx="0" ry="0" width="100%" height="300" />
    <rect x="20" y="320" rx="4" ry="4" width="80%" height="20" />
    <rect x="35" y="350" rx="4" ry="4" width="40%" height="20" />
  </ContentLoader>
);

const ProductCard: React.FC<{ product: any }> = ({ product }) => {
  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">

      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
        <Link href={`/product/${product.id}`}>
          <img
            src={resolveImageSrc(product.images?.[0]?.src)}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt={product.title}
          />
        </Link>

        {/* Action Buttons Overlay */}
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button className="p-2.5 bg-white text-gray-800 rounded-full shadow-md hover:bg-primary hover:text-white transition-colors" title="Add to cart">
            <ShoppingBag size={18} />
          </button>
          <button className="p-2.5 bg-white text-gray-800 rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition-colors" title="Add to Wishlist">
            <Heart size={18} />
          </button>
          <button className="p-2.5 bg-white text-gray-800 rounded-full shadow-md hover:bg-gray-100 transition-colors" title="Quick View">
            <Search size={18} />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="p-4 text-center">
        <Link href={`/product/${product.id}`}>
          <h6 className="text-sm font-medium text-gray-700 mb-1 truncate hover:text-primary cursor-pointer transition-colors px-2">
            {product.title}
          </h6>
        </Link>
        <h4 className="text-base font-bold text-gray-900">₹{product.price}</h4>
      </div>
    </div>
  );
};

const CollectionFullWidth: React.FC = () => {
  const { selectedCategory, selectedBrands, selectedColor, selectedPrice } = useContext(FilterContext);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Fetch Data
  const { data, loading, fetchMore } = useQuery(GET_PRODUCTS, {
    variables: {
      type: selectedCategory,
      priceMax: selectedPrice.max,
      priceMin: selectedPrice.min,
      color: selectedColor,
      brand: selectedBrands,
      sortBy: "ASC_ORDER",
      indexFrom: 0,
      limit: 12,
    },
  });

  const handlePagination = () => {
    setIsLoadingMore(true);
    fetchMore({
      variables: {
        indexFrom: data.products.items.length,
      },
      updateQuery: (prev: any, { fetchMoreResult }) => {
        setIsLoadingMore(false);
        if (!fetchMoreResult) return prev;
        return {
          products: {
            ...prev.products,
            items: [...prev.products.items, ...fetchMoreResult.products.items],
            hasMore: fetchMoreResult.products.hasMore,
          },
        };
      },
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 font-sans">
      {/* Grid Layout */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
        {loading && !data ? (
          // Setup Skeletons
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-[400px]">
              <ProductLoader />
            </div>
          ))
        ) : (
          data?.products?.items.map((product: any, i: number) => (
            <ProductCard product={product} key={product.id || i} />
          ))
        )}
      </div>

      {/* No Products Found State */}
      {!loading && data?.products?.items.length === 0 && (
        <div className="text-center py-20">
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Products Found</h3>
          <p className="text-gray-500">Try adjusting your filters.</p>
        </div>
      )}

      {/* Load More Pagination */}
      {data && data.products.hasMore && (
        <div className="flex justify-center mt-12">
          <button
            onClick={handlePagination}
            disabled={isLoadingMore}
            className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg flex items-center gap-2 disabled:opacity-70"
          >
            {isLoadingMore && <Loader className="animate-spin" size={16} />}
            {isLoadingMore ? "Loading..." : "Load More Products"}
          </button>
        </div>
      )}
    </div>
  );
};

export default CollectionFullWidth;

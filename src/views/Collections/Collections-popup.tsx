/* eslint-disable no-var */
import { gql, useQuery } from "@apollo/client";
import { NextPage } from "next";
import React, { useState } from "react";
import ContentLoader from "react-content-loader";
import { FilterContext } from "../../helpers/filter/filter.context";
import ProductBox from "../layouts/widgets/Product-Box/productbox";
import SidebarPopupPage from "./sidebar-popup-page";
import { Grid, List, X, Filter } from "lucide-react";
import CollectionBanner from "./CollectionBanner";

const PostLoader = () => (
  <ContentLoader height={350} speed={2} backgroundColor="#f3f3f3" foregroundColor="#ecebeb" className="w-full">
    <rect x="0" y="0" rx="2" ry="2" width="100%" height="250" />
    <rect x="0" y="260" rx="2" ry="2" width="60%" height="15" />
    <rect x="0" y="285" rx="2" ry="2" width="40%" height="15" />
  </ContentLoader>
);

const GET_PRODUCTS = gql`
  query getProducts($type: CategoryType!, $priceMax: Int, $priceMin: Int, $color: String, $brand: [String], $limit: Int, $indexFrom: Int, $sortBy: SortBy) {
    products(type: $type, priceMax: $priceMax, priceMin: $priceMin, color: $color, brand: $brand, limit: $limit, indexFrom: $indexFrom, sortBy: $sortBy) {
      total
      hasMore
      items {
        id
        title
        description
        type
        brand
        category
        price
        new
        sale
        discount
        variants {
          id
          sku
          size
          color
          image_id
        }
        images {
          image_id
          id
          alt
          src
        }
      }
    }
  }
`;

type CollectionProps = {
  cols: any;
  layoutList: string;
};

const CollectionPopup: NextPage<CollectionProps> = ({ cols, layoutList }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { selectedCategory, selectedBrands, selectedColor, selectedPrice, sidebarpopup, setSidebarpopup } = React.useContext(FilterContext);
  const [gridClass, setGridClass] = useState("grid-cols-2 md:grid-cols-4");
  const [isListView, setIsListView] = useState(false);

  // Using layoutList prop to determine initial state if needed, but managing local state mainly.

  var { data, loading, fetchMore } = useQuery(GET_PRODUCTS, {
    variables: {
      type: selectedCategory,
      priceMax: selectedPrice.max,
      priceMin: selectedPrice.min,
      color: selectedColor,
      brand: selectedBrands,
      sortBy: "ASC_ORDER",
      indexFrom: 0,
      limit: 10,
    },
  });

  const handlePagination = () => {
    setIsLoading(true);
    fetchMore({
      variables: {
        indexFrom: data.products.items.length,
      },
      updateQuery: (prev: any, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev;
        setIsLoading(false);
        return {
          products: {
            __typename: prev.products.__typename,
            total: prev.products.total,
            items: [...prev.products.items, ...fetchMoreResult.products.items],
            hasMore: fetchMoreResult.products.hasMore,
          },
        };
      },
    });
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-8 font-sans">

      {/* Banner */}
      {/* <CollectionBanner /> - Keeping commented as per original, or we can enable it */}

      {/* Toolbar & Filter Trigger */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm sticky top-24 z-30">

        {/* Filter Toggle Button */}
        <button
          onClick={() => setSidebarpopup(!sidebarpopup)}
          className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition-colors"
        >
          <Filter size={18} />
          Filter Products
        </button>

        {/* Layout Controls */}
        <div className="flex items-center gap-4">
          <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-100">
            <button
              onClick={() => { setIsListView(false); setGridClass("grid-cols-2 md:grid-cols-4"); }}
              className={`p-2 rounded-md transition-all ${!isListView && gridClass.includes("grid-cols-4") ? "bg-white shadow text-primary" : "text-gray-400 hover:text-gray-600"}`}
              title="Grid 4"
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => { setIsListView(false); setGridClass("grid-cols-2 md:grid-cols-3"); }}
              className={`p-2 rounded-md transition-all ${!isListView && gridClass.includes("grid-cols-3") ? "bg-white shadow text-primary" : "text-gray-400 hover:text-gray-600"}`}
              title="Grid 3"
            >
              <div className="flex gap-0.5">
                <div className="w-1 h-4 bg-current rounded-sm" />
                <div className="w-1 h-4 bg-current rounded-sm" />
                <div className="w-1 h-4 bg-current rounded-sm" />
              </div>
            </button>
            <button
              onClick={() => { setIsListView(true); setGridClass("grid-cols-1"); }}
              className={`p-2 rounded-md transition-all ${isListView ? "bg-white shadow text-primary" : "text-gray-400 hover:text-gray-600"}`}
              title="List View"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Popup Overlay */}
      <div className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${sidebarpopup ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className={`absolute right-0 top-0 h-full w-full md:w-[400px] bg-white shadow-2xl transform transition-transform duration-300 ${sidebarpopup ? "translate-x-0" : "translate-x-full"}`}>
          <div className="p-6 h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Filters</h2>
              <button onClick={() => setSidebarpopup(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            <SidebarPopupPage />
          </div>
        </div>
      </div>


      {/* Product Grid */}
      <div className={`grid gap-6 ${isListView ? "grid-cols-1" : gridClass}`}>
        {!data || !data.products || !data.products.items || data.products.items.length === 0 || loading ? (
          <>
            <div className="w-full"><PostLoader /></div>
            <div className="w-full"><PostLoader /></div>
            <div className="w-full"><PostLoader /></div>
            <div className="w-full"><PostLoader /></div>
          </>
        ) : (
          data.products.items.map((item: any, i: any) => (
            <div key={i} className="w-full">
              <ProductBox
                newLabel={item.new}
                {...item}
                layout={isListView ? "list-view" : ""}
              />
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {data && data.products.hasMore && (
        <div className="flex justify-center mt-12">
          <button
            onClick={() => handlePagination()}
            className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg flex items-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load More Products"}
          </button>
        </div>
      )}

    </div>
  );
};

export default CollectionPopup;

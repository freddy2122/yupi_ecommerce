import { useContext, useEffect, useState } from "react";
import { FilterContext } from "@/helpers/filter/filter.context";
import {
  fetchCategories,
  fetchBrands,
  fetchColors,
  Category,
  Brand,
  Color,
} from "@/services/apiService";
import { useRouter } from "next/navigation";
import { X, ChevronLeft, SlidersHorizontal, Check, Minus } from "lucide-react";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";

const Sidebar = () => {
  const { selectedCurr } = useContext(CurrencyContext) as any;
  const currencySymbol = selectedCurr?.symbol ?? "";
  const {
    handleBrands,
    selectedBrands,
    selectedColor,
    setSelectedColor,
    setSelectedPrice,
    setSelectedBrands,
    setSelectedCategory,
    selectedCategory,
    selectedPrice,
    leftSidebarOpen,
    setLeftSidebarOpen,
  } = useContext(FilterContext);

  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [colors, setColors] = useState<Color[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [cat, br, col] = await Promise.all([
        fetchCategories(),
        fetchBrands(),
        fetchColors(),
      ]);
      setCategories(cat);
      setBrands(br);
      setColors(col);
      setLoading(false);
    };
    loadData();
  }, []);

  useEffect(() => {
    router.push(
      `?brand=${selectedBrands}&color=${selectedColor}&category=${selectedCategory}&pricemin=${selectedPrice.min}&pricemax=${selectedPrice.max}`
    );
  }, [selectedBrands, selectedColor, selectedCategory, selectedPrice]);

  const resetFilter = () => {
    setSelectedBrands([]);
    setSelectedColor("");
    setSelectedPrice({ min: 0, max: 1000 });
    setSelectedCategory("ALL");
  };

  return (
    <aside className={`w-full bg-white transition-all duration-300 font-sans`}>
      {/* Mobile Sidebar Overlay & Header */}
      <div className={`md:block ${leftSidebarOpen ? "fixed inset-0 z-50 bg-white overflow-y-auto p-4" : "hidden md:block"}`}>

        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-primary" />
            <h2 className="text-lg font-bold text-gray-900 tracking-tight">Refine Selection</h2>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={resetFilter}
              className="text-xs font-semibold text-gray-400 hover:text-primary transition-colors underline decoration-dotted decoration-gray-300 underline-offset-4"
            >
              Clear All
            </button>
            <button
              onClick={() => setLeftSidebarOpen(false)}
              className="md:hidden p-2 bg-gray-50 rounded-full hover:bg-gray-100 text-gray-500"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-10">
          {/* CATEGORIES */}
          <section>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Categories</h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory("ALL")}
                className={`flex items-center justify-between w-full px-2 py-2 text-sm rounded-lg transition-all text-left group ${selectedCategory === "ALL"
                    ? "text-primary font-bold bg-primary/5"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
              >
                <span>All Products</span>
                {selectedCategory === "ALL" && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat.name.toUpperCase())}
                  className={`flex items-center justify-between w-full px-2 py-2 text-sm rounded-lg transition-all text-left group ${selectedCategory === cat.name.toUpperCase()
                      ? "text-primary font-bold bg-primary/5"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.name.toUpperCase() && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                </button>
              ))}
            </div>
          </section>

          {/* PRICE */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Price Range</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: `Under ${currencySymbol}100`, min: 0, max: 100 },
                { label: `${currencySymbol}100 - ${currencySymbol}200`, min: 100, max: 200 },
                { label: `${currencySymbol}200 - ${currencySymbol}300`, min: 200, max: 300 },
                { label: `${currencySymbol}300 - ${currencySymbol}400`, min: 300, max: 400 },
                { label: `Over ${currencySymbol}400`, min: 400, max: 1000 },
              ].map((price, idx) => {
                const isSelected = selectedPrice.min === price.min && selectedPrice.max === price.max;
                return (
                  <label
                    key={idx}
                    className={`flex cursor-pointer items-center gap-3 px-2 py-2 text-sm rounded-lg transition-all hover:bg-gray-50 group`}
                  >
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${isSelected ? "border-primary bg-primary" : "border-gray-200 bg-white group-hover:border-gray-300"
                      }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <span className={`${isSelected ? "text-gray-900 font-medium" : "text-gray-600"}`}>
                      {price.label}
                    </span>
                    <input
                      type="radio"
                      name="price"
                      className="hidden"
                      checked={isSelected}
                      onChange={() => setSelectedPrice({ min: price.min, max: price.max })}
                    />
                  </label>
                );
              })}
            </div>
          </section>

          {/* BRANDS */}
          <section>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Brands</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {brands.map((brand, i) => {
                const isChecked = selectedBrands.includes(brand.name);
                return (
                  <label
                    key={`${brand.name}-${i}`}
                    className="flex cursor-pointer items-center justify-between group py-1"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${isChecked ? "bg-gray-900 border-gray-900 text-white" : "border-gray-200 bg-white text-transparent group-hover:border-gray-300"
                        }`}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className={`text-sm transition-colors ${isChecked ? "text-gray-900 font-medium" : "text-gray-600 group-hover:text-gray-900"}`}>
                        {brand.name}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleBrands(brand.name)}
                      className="hidden"
                    />
                  </label>
                )
              })}
            </div>
          </section>

          {/* COLORS */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Colors</h3>
              {selectedColor && (
                <button onClick={() => setSelectedColor("")} className="text-[10px] font-bold text-red-500 hover:bg-red-50 px-2 py-0.5 rounded uppercase tracking-wide">
                  Clear
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => {
                const isSelected = selectedColor === color.value;
                return (
                  <button
                    key={color.id}
                    title={color.name}
                    onClick={() => setSelectedColor(color.value)}
                    className={`w-8 h-8 rounded-full border shadow-sm transition-all relative ${isSelected ? "ring-2 ring-primary ring-offset-2 border-transparent scale-110" : "border-gray-200 hover:border-gray-300 hover:scale-105"
                      }`}
                    style={{ backgroundColor: color.value }}
                  >
                    {isSelected && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        {/* Optional checkmark vs contrast issues, sticking to ring */}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </section>
        </div>

      </div>

      {/* Search Overlay/Mobile Toggle backdrop */}
      {leftSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setLeftSidebarOpen(false)}
        />
      )}
    </aside>
  );
};

export default Sidebar;

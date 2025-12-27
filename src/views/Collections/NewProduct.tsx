import { NextPage } from "next";
import Slider from "react-slick";
import { useContext, useEffect, useState } from "react";
import { fetchSpecialProducts, resolveImageSrc, Product } from "@/services/apiService";
import { Star } from "lucide-react";
import Link from "next/link";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";

var bestSellerSetting = {
  dots: false,
  infinite: false, // Changed to false to prevent cloning issues with few items
  speed: 300,
  slidesToShow: 1,
  slidesToScroll: 1,
  respondTo: "slider",
  autoplay: true,
  autoplaySpeed: 5000,
};

const NewProduct: NextPage = () => {
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { selectedCurr } = useContext(CurrencyContext);
  const { symbol, value } = selectedCurr;

  useEffect(() => {
    const loadNewProducts = async () => {
      try {
        setLoading(true);
        const products = await fetchSpecialProducts({ new: true });
        setNewProducts(products.slice(0, 6)); // Limit to 6 products
      } catch (error) {
        console.error('Failed to load new products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadNewProducts();
  }, []);

  if (loading) return null; // Or a skeleton loader if preferred, but keeping it clean

  // Group products into chunks of 3 for the vertical slider effect (similar to original logic)
  const productChunks = [];
  for (let i = 0; i < newProducts.length; i += 3) {
    productChunks.push(newProducts.slice(i, i + 3));
  }

  return (
    <div className="w-full bg-white rounded-xl border border-gray-100 p-5 font-sans mt-6 shadow-sm">
      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6 border-b border-gray-100 pb-2">
        New Products
      </h3>

      <div className="new-product-slider">
        <Slider {...bestSellerSetting}>
          {productChunks.map((chunk, slideIndex) => (
            <div key={slideIndex} className="space-y-5">
              {chunk.map((product, index) => (
                <div key={product._id} className="group flex items-center gap-4">
                  <Link href={`/product-details/${product._id}-${typeof product.title === "string" ? product.title.trim().replace(/\s+/g, "-").toLowerCase() : "product"}`} className="block w-20 h-24 shrink-0 overflow-hidden rounded-lg bg-gray-50 border border-gray-100">
                    <img
                      src={resolveImageSrc(product.images?.[0]?.src)}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex text-yellow-400 mb-1 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={10} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                    <Link href={`/product-details/${product._id}-${typeof product.title === "string" ? product.title.trim().replace(/\s+/g, "-").toLowerCase() : "product"}`}>
                      <h4 className="text-sm font-medium text-gray-700 truncate group-hover:text-primary transition-colors mb-1">
                        {product.title}
                      </h4>
                    </Link>
                    <span className="text-base font-bold text-gray-900">{symbol}{(Number(product.price || 0) * value).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default NewProduct;

import Img from "@/utils/BgImgRatio";
import { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { Fragment, useContext, useRef, useState } from "react";
import { Modal, ModalBody } from "@/reactstrap-shim";
import { CurrencyContext } from "@/helpers/currency/CurrencyContext";
import Slider from "react-slick";
import { ShoppingBag, Heart, Search, RefreshCw, X } from "lucide-react";
import { resolveImageSrc } from "@/services/apiService";

interface productType {
  id: string | number;
  title: string;
  newLabel: boolean;
  sale: Boolean;
  price: number;
  discount: number;
  stock: number;
  imgCover: string;
  images: any;
  layout: string;
  addCart: Function;
  addWish: Function;
  hoverEffect: any;
  item: any;
  type: Array<string>;
}

const ProductBox: NextPage<productType> = ({ layout, id, item, title, newLabel, sale, price, discount, stock, imgCover, images, addCart, addWish, hoverEffect }) => {
  const currencyContext = useContext(CurrencyContext);
  const { selectedCurr } = currencyContext;
  const [imgsrc, setImgsrc] = useState("");
  const [imageCover, setImageCover] = useState(imgCover);

  const imgChange = (src: string) => {
    setImgsrc(src);
  };

  const slider2 = useRef<Slider | null>(null);
  const [nav1, setNav1] = useState<Slider | null>(null);
  const router = useRouter();
  const [modal, setModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [stockState, setStockState] = useState("InStock");

  // Clean up title for URL
  const titleProps = title ? title.replace(/\s+/g, '-').toLowerCase() : 'product';
  const productId = item?._id ?? item?.id ?? id;
  const productIdString = productId !== undefined && productId !== null ? String(productId) : "";
  const productDetailsHref = productIdString ? `/product-details/${productIdString}-${titleProps}` : "";
  const displayImageSrc = resolveImageSrc((imageCover || images?.[0]?.src || images?.[0]) as unknown);

  const minusQty = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
      setStockState("InStock");
    }
  };

  const plusQty = () => {
    if (stock > quantity) setQuantity(quantity + 1);
    else setStockState("Out of Stock !");
  };

  const changeQty = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(parseInt(e.target.value));
  };

  const QuickView = () => {
    setModal(!modal);
  };

  const clickProductDetail = () => {
    if (!productDetailsHref) return;
    router.push(productDetailsHref);
  };

  const formatPrice = (p: number) => {
    return (p * selectedCurr.value).toFixed(2);
  };

  const discountedPrice = price - (price * (discount / 100));

  // Render List View
  if (layout === "list-view") {
    return (
      <div className="flex gap-6 border border-gray-100 rounded-xl bg-white p-4 hover:shadow-lg transition-shadow duration-300 items-center">
        <div className="relative w-48 h-64 shrink-0 overflow-hidden rounded-lg bg-gray-50 cursor-pointer" onClick={clickProductDetail}>
          <img
            src={displayImageSrc}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            alt={title}
          />
          {newLabel && <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded-sm uppercase tracking-wider font-bold">New</span>}
          {sale && <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-sm uppercase tracking-wider font-bold">Sale</span>}
        </div>

        <div className="flex-1">
          <div className="flex mb-2">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="fa fa-star text-yellow-400 text-sm mr-1"></i>
            ))}
          </div>
          {productDetailsHref ? (
            <Link href={productDetailsHref}>
              <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-primary transition-colors">{title}</h3>
            </Link>
          ) : (
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          )}
          <div className="text-lg font-bold text-gray-900 mb-4">
            {selectedCurr.symbol}{formatPrice(discountedPrice)}
            {discount > 0 && <span className="text-gray-400 line-through text-sm ml-2">{selectedCurr.symbol}{formatPrice(price)}</span>}
          </div>
          <p className="text-gray-600 mb-6 line-clamp-2 md:line-clamp-3">
            {item?.description || "No description available for this product."}
          </p>
          <div className="flex gap-2">
            <button onClick={() => addCart(item)} className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-black transition-colors">
              Add to Cart
            </button>
            <button onClick={() => QuickView()} className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
              <Search size={20} />
            </button>
            <button onClick={() => addWish(item)} className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render Grid View (Default)
  return (
    <Fragment>
      <div className="group relative bg-white overflow-hidden rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 h-full flex flex-col">

        {/* Image Area */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
          <div className="w-full h-full cursor-pointer" onClick={clickProductDetail}>
            <img
              src={displayImageSrc}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt={title}
            />
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {newLabel && <span className="bg-black text-white text-[10px] px-2 py-1 uppercase tracking-wider font-bold rounded-sm">New</span>}
            {sale && <span className="bg-red-500 text-white text-[10px] px-2 py-1 uppercase tracking-wider font-bold rounded-sm">Sale</span>}
          </div>

          {/* Hover Actions */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
            <button
              onClick={() => addCart(item)}
              className="w-10 h-10 bg-white text-gray-900 rounded-full flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-colors"
            >
              <ShoppingBag size={18} />
            </button>
            <button
              onClick={() => addWish(item)}
              className="w-10 h-10 bg-white text-gray-900 rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 hover:text-red-500 transition-colors"
            >
              <Heart size={18} />
            </button>
            <button
              onClick={() => QuickView()}
              className="w-10 h-10 bg-white text-gray-900 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
            >
              <Search size={18} />
            </button>
          </div>
        </div>

        {/* Small Image Thumbnails (if hoverEffect suggests it or consistent style) */}
        {/* Skipping thumbnails in grid to keep it clean, can add back if requested */}

        {/* Details Area */}
        <div className="p-4 text-center mt-auto">
          <div className="flex justify-center mb-2 text-yellow-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <i key={i} className="fa fa-star text-[10px]"></i>
            ))}
          </div>

          {productDetailsHref ? (
            <Link href={productDetailsHref}>
              <h6 className="text-sm font-medium text-gray-700 hover:text-primary transition-colors truncate mb-1 px-2 cursor-pointer">
                {title}
              </h6>
            </Link>
          ) : (
            <h6 className="text-sm font-medium text-gray-700 truncate mb-1 px-2">{title}</h6>
          )}

          <div className="flex items-center justify-center gap-2">
            <span className="text-base font-bold text-gray-900">
              {selectedCurr.symbol}{formatPrice(discountedPrice)}
            </span>
            {discount > 0 && (
              <span className="text-xs text-gray-400 line-through">
                {selectedCurr.symbol}{formatPrice(price)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      <Modal isOpen={modal} toggle={QuickView} centered size="lg" className="theme-modal">
        <div className="relative bg-white rounded-lg overflow-hidden shadow-2xl max-w-5xl w-full mx-auto">
          <button
            onClick={QuickView}
            className="absolute right-4 top-4 z-50 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image Slider */}
            <div className="bg-gray-50 p-4">
              {/* Simplified Image View for Quick View */}
              <div className="aspect-square overflow-hidden rounded-xl mb-4">
                <img
                  src={displayImageSrc}
                  className="w-full h-full object-cover"
                  alt={title}
                />
              </div>
            </div>

            {/* Details */}
            <div className="p-8 flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
              <div className="text-xl font-bold text-primary mb-4">
                {selectedCurr.symbol}{formatPrice(discountedPrice)}
                {discount > 0 && <span className="text-gray-400 line-through text-base ml-2">{selectedCurr.symbol}{formatPrice(price)}</span>}
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">
                {item?.description?.substring(0, 150)}...
              </p>

              <div className="space-y-4">
                {/* Quantity */}
                <div>
                  <span className="text-sm font-bold text-gray-900 uppercase block mb-2">Quantity</span>
                  <div className="flex items-center w-32 border border-gray-200 rounded-lg">
                    <button onClick={minusQty} className="px-3 py-2 text-gray-500 hover:bg-gray-50 border-r border-gray-200">-</button>
                    <input type="text" className="w-full text-center border-none focus:ring-0 text-gray-900 font-bold" value={quantity} readOnly />
                    <button onClick={plusQty} className="px-3 py-2 text-gray-500 hover:bg-gray-50 border-l border-gray-200">+</button>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => addCart(item, quantity)}
                    className="flex-1 bg-gray-900 text-white font-bold py-3 px-6 rounded-lg hover:bg-black transition-colors"
                  >
                    Add to Cart
                  </button>
                  {productDetailsHref ? (
                    <Link
                      href={productDetailsHref}
                      className="flex-1 border border-gray-200 text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-gray-50 text-center transition-colors"
                    >
                      View Details
                    </Link>
                  ) : (
                    <button
                      type="button"
                      className="flex-1 border border-gray-200 text-gray-400 font-bold py-3 px-6 rounded-lg text-center cursor-not-allowed"
                      disabled
                    >
                      View Details
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </Fragment>
  );
};

export default ProductBox;

"use client";

import { NextPage } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchBanners, Banner, resolveImageSrc } from "@/services/apiService";
import { Skeleton } from "@/common/skeleton"; // Assuming simple skeleton or loading state

const DiscountBanner: NextPage = () => {
  const [banner, setBanner] = useState<Banner | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const banners = await fetchBanners();
        // Just picking the first one for now, or you could filter by category 'discount' if it existed
        // Assuming the backend returns some banners, we take the last one or a specific one?
        // Let's take the first one that has a title.
        if (banners && banners.length > 0) {
          setBanner(banners[0]);
        }
      } catch (error) {
        console.error("Failed to load discount banner", error);
      } finally {
        setLoading(false);
      }
    };
    loadBanners();
  }, []);

  if (loading) {
    return (
      <section className="discount-banner bg-white py-10 sm:py-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-64 rounded-2xl bg-neutral-100 animate-pulse"></div>
        </div>
      </section>
    );
  }

  if (!banner) {
    return null; // Or return default static if preferred
  }

  return (
    <section className="discount-banner bg-white py-10 sm:py-12">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-2xl bg-neutral-50 p-6 shadow-sm ring-1 ring-black/5 sm:p-10"
          style={banner.Image ? {
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.95), rgba(255,255,255,0.8)), url(${resolveImageSrc(banner.Image)})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          } : {}}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between relative z-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-neutral-600">{banner.subTitle1 || "Limited-time offer"}</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
                {banner.title1 || "Discount on every single item on our site."}
              </h2>
              {!!banner.title2 && (
                <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">{banner.title2}</p>
              )}
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              {!!banner.category && (
                <span className="inline-flex items-center justify-center rounded-full bg-black/5 px-4 py-2 text-sm font-semibold text-neutral-900">
                  {banner.category}
                </span>
              )}
              <Link
                href={{ pathname: "/collections/leftsidebar/", query: { category: banner.category } }}
                className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
              >
                {banner.btn || "Voir"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscountBanner;

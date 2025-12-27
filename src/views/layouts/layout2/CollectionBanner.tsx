/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";
import { NextPage } from "next";
import Link from "next/link";

import { fetchBanners, resolveImageSrc } from "@/services/apiService";

const CollectionBanner: NextPage = () => {
  const [banners, setBanners] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const list = await fetchBanners();
        setBanners(Array.isArray(list) ? list : []);
      } catch {
        setBanners([]);
      }
    };
    void load();
  }, []);

  const displayBanners = (banners || []).slice(0, 3);

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {displayBanners.map((data) => (
            <div
              key={data._id || data.title1 || data.title2 || data.category}
              className="group relative overflow-hidden rounded-2xl bg-neutral-100 shadow-sm ring-1 ring-black/5"
            >
              <img
                src={resolveImageSrc(data.Image)}
                alt={String(data.title1 || "Banner")}
                className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-[260px]"
              />

              <div className="pointer-events-none absolute inset-0 bg-black/35" />

              <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{data.title1 || data.title2 || ""}</h3>
                    <p className="mt-1 text-sm font-medium text-white/85 sm:text-base">{data.subTitle1 || data.sub_title1 || data.title2 || ""}</p>
                  </div>
                  <span className="hidden rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-900 sm:inline-flex">
                    {data.category || ""}
                  </span>
                </div>

                <div className="mt-4">
                  <Link
                    href={{ pathname: "/collections/leftsidebar/", query: { category: data.category } }}
                    className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:bg-white"
                  >
                    {data.btn || "Voir"}
                    <i className="fa fa-arrow-circle-right" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionBanner;

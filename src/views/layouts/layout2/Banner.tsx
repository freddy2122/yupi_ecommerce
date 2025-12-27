/* eslint-disable @next/next/no-img-element */
import { NextPage } from "next";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type BannerCard = {
  title: string;
  subtitle: string;
  imageSrc: string;
  href: string;
  ctaLabel: string;
  badges?: Array<{
    label: string;
    tone?: "dark" | "primary" | "success";
  }>;
};

const banners: BannerCard[] = [
  {
    title: "Smartphones",
    subtitle: "Meilleures offres",
    imageSrc: "/images/layout-1/collection-banner/1.jpg",
    href: "/collections/categories",
    ctaLabel: "Voir",
    badges: [{ label: "Nouveau", tone: "primary" }],
  },
  {
    title: "Laptops",
    subtitle: "Performance & productivité",
    imageSrc: "/images/layout-1/laptop.jpg",
    href: "/collections/categories",
    ctaLabel: "Voir",
    badges: [{ label: "Best seller", tone: "dark" }],
  },
  {
    title: "Nikon Camera",
    subtitle: "Promos du moment",
    imageSrc: "/images/layout-1/collection-banner/7.jpg",
    href: "/collections/categories",
    ctaLabel: "Voir",
    badges: [{ label: "-10%", tone: "success" }],
  },
];

const badgeToneClass = (tone: NonNullable<BannerCard["badges"]>[number]["tone"]) => {
  switch (tone) {
    case "primary":
      return "bg-primary text-white";
    case "success":
      return "bg-emerald-500 text-white";
    case "dark":
    default:
      return "bg-black/70 text-white";
  }
};

const BannerCardView = ({ banner, className }: { banner: BannerCard; className?: string }) => (
  <div
    className={`group relative h-[220px] overflow-hidden rounded-2xl bg-neutral-900 shadow-sm ring-1 ring-black/5 sm:h-[260px] ${
      className ?? ""
    }`}
  >
    <img
      src={banner.imageSrc}
      alt={banner.title}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />

    {banner.badges && banner.badges.length > 0 ? (
      <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
        {banner.badges.map((badge) => (
          <span
            key={`${banner.title}-${badge.label}`}
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${badgeToneClass(
              badge.tone,
            )}`}
          >
            {badge.label}
          </span>
        ))}
      </div>
    ) : null}

    <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{banner.title}</h3>
      <p className="mt-1 text-sm font-medium text-white/85 sm:text-base">{banner.subtitle}</p>

      <div className="mt-4">
        <Link
          href={banner.href}
          className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-neutral-900 shadow-sm transition hover:bg-white"
        >
          {banner.ctaLabel}
          <i className="fa fa-arrow-circle-right" />
        </Link>
      </div>
    </div>
  </div>
);

const BannerSection: NextPage = () => (
  <section className="py-10 sm:py-12">
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="md:hidden">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={14}
          slidesPerView={1.1}
          centeredSlides={false}
          className="w-full banner-swiper"
        >
          {banners.map((banner) => (
            <SwiperSlide key={banner.title} className="pb-10">
              <BannerCardView banner={banner} />
            </SwiperSlide>
          ))}
        </Swiper>

        <style jsx global>{`
          .banner-swiper .swiper-pagination {
            bottom: 0px !important;
          }

          .banner-swiper .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: rgba(17, 24, 39, 0.35);
            opacity: 1;
            margin: 0 7px !important;
            transition: all 0.25s ease;
          }

          .banner-swiper .swiper-pagination-bullet-active {
            background: rgba(17, 24, 39, 0.9);
            width: 28px;
            border-radius: 9999px;
          }
        `}</style>
      </div>

      <div className="hidden md:block">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6 xl:col-span-5">
            <BannerCardView banner={banners[0]} />
          </div>
          <div className="col-span-12 md:col-span-6 xl:col-span-5">
            <BannerCardView banner={banners[1]} />
          </div>
          <div className="col-span-12 md:col-span-12 xl:col-span-2">
            <BannerCardView banner={banners[2]} className="xl:h-[260px]" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default BannerSection;

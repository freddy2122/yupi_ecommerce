import { NextPage } from "next";
import Link from "next/link";

const CollectionBanner: NextPage = () => (
  <div className="relative w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-8 group">
    <Link href="#" className="block w-full h-full">
      <img
        src="/images/category/1.jpg"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        alt="Fashion Collection"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
    </Link>

    <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 md:p-12 text-white">
      <h4 className="text-sm md:text-base font-bold uppercase tracking-[0.2em] mb-3 text-white/90">
        Fashion
      </h4>
      <h5 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-tight max-w-3xl">
        New Summer Collection
      </h5>
      <p className="hidden md:block text-white/80 max-w-2xl text-base leading-relaxed">
        Discover the latest trends in fashion. From casual wear to elegant evening dresses,
        find everything you need to upgrade your wardrobe for the new season.
      </p>
    </div>
  </div>
);

export default CollectionBanner;

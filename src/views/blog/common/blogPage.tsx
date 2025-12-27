/* eslint-disable @next/next/no-img-element */
import React from "react";
import { NextPage } from "next";

interface Recent {
  img: string;
  date: string;
  hits: string;
}

interface BlogProps {
  blog: Recent;
}

interface Populars {
  date: string;
  title: string;
  hits: string;
  desc: string;
}

interface PopularProp {
  popular: Populars;
}

const popularData = [
  {
    date: "03-May",
    title: "Fashion Trends for Summer 2024",
    hits: "2.4k hits",
    desc: "Discover the latest styles hitting the runway this season.",
  },
  {
    date: "15-Apr",
    title: "10 Tips for Sustainable Living",
    hits: "1.8k hits",
    desc: "Easy ways to reduce your carbon footprint starting today.",
  },
  {
    date: "28-Mar",
    title: "The Future of E-Commerce",
    hits: "3.2k hits",
    desc: "How technology is reshaping the way we shop online.",
  },
  {
    date: "10-Feb",
    title: "Healthy Eating on a Budget",
    hits: "4.5k hits",
    desc: "Nutritious meals that won't break the bank.",
  },
  {
    date: "05-Jan",
    title: "Best Tech Gadgets of the Year",
    hits: "5.1k hits",
    desc: "A review of the must-have electronics for tech enthusiasts.",
  },
];

const recentData = [
  {
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=300&q=80",
    date: "25 May 2024",
    hits: "125 hits",
  },
  {
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=300&q=80",
    date: "18 May 2024",
    hits: "98 hits",
  },
  {
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80",
    date: "12 May 2024",
    hits: "245 hits",
  },
  {
    img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=300&q=80",
    date: "05 May 2024",
    hits: "150 hits",
  },
  {
    img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=300&q=80",
    date: "28 Apr 2024",
    hits: "89 hits",
  },
];

const RecentList: NextPage<BlogProps> = ({ blog }) => {
  return (
    <li className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors p-2 rounded-lg group">
      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
        <img src={blog.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Blog Image" />
      </div>
      <div className="flex-1">
        <h6 className="text-sm font-semibold text-gray-700 group-hover:text-primary transition-colors">{blog.date}</h6>
        <p className="text-xs text-gray-500 mt-1">{blog.hits}</p>
      </div>
    </li>
  );
};

const PopularList: React.FC<PopularProp> = ({ popular }) => {
  return (
    <li className="py-4 border-b border-gray-100 last:border-0">
      <div className="flex items-start gap-4 mb-2">
        <div className="flex flex-col items-center justify-center bg-gray-50 rounded-lg p-2 min-w-[60px] text-center border border-gray-100">
          <span className="text-sm font-bold text-gray-900 block">{popular.date.split("-")[0]}</span>
          <span className="text-xs text-gray-500 uppercase">{popular.date.split("-")[1]}</span>
        </div>
        <div className="flex-1">
          <h6 className="text-sm font-bold text-gray-900 leading-tight mb-1 hover:text-primary transition-colors cursor-pointer line-clamp-2">{popular.title}</h6>
          <p className="text-xs text-gray-400">{popular.hits}</p>
        </div>
      </div>
      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{popular.desc}</p>
    </li>
  );
};

const Blog: NextPage = () => {
  return (
    <div className="w-full lg:w-3/12 space-y-8 h-fit lg:sticky lg:top-24">
      {/* Recent Blog Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
        <h4 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Recent Posts</h4>
        <ul className="space-y-1">
          {recentData.map((data, i) => (
            <RecentList blog={data} key={i} />
          ))}
        </ul>
      </div>

      {/* Popular Blog Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
        <h4 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Popular Articles</h4>
        <ul className="space-y-1">
          {popularData.map((data, i) => (
            <PopularList popular={data} key={i} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Blog;

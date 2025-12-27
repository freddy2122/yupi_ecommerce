/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { NextPage } from "next";
import { User, MessageCircle, Heart, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface Medias {
  img: string;
  date: string;
  desc1: string;
  post: string;
  hits: string;
  comment: string;
  desc2: string;
  category: string;
}

interface MediaProps {
  media: Medias;
}

const mediaData = [
  {
    img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    date: "26 Nov 2023",
    category: "Fashion",
    desc1: "The Ultimate Guide to Summer Fashion Trends 2024",
    post: "Sarah J.",
    hits: "2.5k",
    comment: "45",
    desc2: "Explore the hottest styles hitting the runways and streets this summer. From vibrant colors to sustainable fabrics, find out what's trending and how to upgrade your wardrobe for the season.",
  },
  {
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    date: "20 Nov 2023",
    category: "Technology",
    desc1: "How AI is Revolutionizing the E-Commerce Experience",
    post: "TechDaily",
    hits: "5.1k",
    comment: "128",
    desc2: "Artificial Intelligence is no longer just a buzzword. See how it's personalizing shopping experiences, optimizing supply chains, and changing the way we interact with online stores.",
  },
  {
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80",
    date: "15 Nov 2023",
    category: "food & health",
    desc1: "Healthy Eating: Simple Recipes for a Busy Lifestyle",
    post: "Chef Mike",
    hits: "8.3k",
    comment: "210",
    desc2: "Who says healthy eating has to be complicated? Discover delicious, nutritious recipes that you can whip up in under 30 minutes, perfect for those with a packed schedule.",
  },
  {
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80",
    date: "10 Nov 2023",
    category: "Business",
    desc1: "Starting Your Own Online Business: A Beginner's Guide",
    post: "BizInsider",
    hits: "12k",
    comment: "340",
    desc2: "Learn the essential steps to launch a successful e-commerce store. From product sourcing to digital marketing strategies, we cover everything you need to know to get started.",
  },
  {
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    date: "05 Nov 2023",
    category: "Lifestyle",
    desc1: "10 Habits of Highly Productive People",
    post: "LifeCoach",
    hits: "15k",
    comment: "560",
    desc2: "Unlock your full potential by adopting these simple yet effective habits. From morning routines to time blocking, learn how to get more done in less time.",
  },
  {
    img: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=80",
    date: "01 Nov 2023",
    category: "Travel",
    desc1: "Hidden Gems: Top Travel Destinations for 2024",
    post: "Wanderlust",
    hits: "9.8k",
    comment: "175",
    desc2: "Looking for your next adventure? Skip the tourist traps and discover these breathtaking, lesser-known destinations that are waiting to be explored.",
  },
];

const MediaList: React.FC<MediaProps> = ({ media }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row group mb-8">
      {/* Image Section */}
      <div className="md:w-5/12 lg:w-4/12 relative aspect-video md:aspect-auto overflow-hidden">
        <Link href="/blog/blog-detail">
          <img
            src={media.img}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt="Blog Post"
          />
        </Link>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 border border-gray-200">
          {media.date}
        </div>
        <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
          {media.category}
        </div>
      </div>

      {/* Content Section */}
      <div className="md:w-7/12 lg:w-8/12 p-6 md:p-8 flex flex-col justify-center">
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">
          <div className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
            <User size={14} className="text-primary" />
            {media.post}
          </div>
          <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
          <div className="flex items-center gap-1.5">
            <Heart size={14} className="text-red-500" />
            {media.hits}
          </div>
          <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
          <div className="flex items-center gap-1.5">
            <MessageCircle size={14} className="text-blue-500" />
            {media.comment} Comments
          </div>
        </div>

        <Link href="/blog/blog-detail">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 hover:text-primary transition-colors leading-tight">
            {media.desc1}
          </h3>
        </Link>

        <p className="text-gray-600 mb-6 leading-relaxed line-clamp-2 md:line-clamp-3">
          {media.desc2}
        </p>

        <div className="mt-auto">
          <Link href="/blog/blog-detail" className="text-primary font-bold hover:text-gray-900 transition-colors inline-flex items-center gap-2 text-sm uppercase tracking-wider group-hover:gap-3">
            Read Article <i className="fa fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

const MediaPage: NextPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3; // Showing 3 posts per page

  // Calculate indices
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = mediaData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(mediaData.length / itemsPerPage);

  const paginate = (pageNumber: number) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(pageNumber);
  };

  return (
    <div className="w-full">
      {currentItems.map((data, i) => (
        <MediaList media={data} key={i} />
      ))}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12 gap-2">
          {/* Previous Button */}
          <button
            onClick={() => paginate(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className={`w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center transition-colors ${currentPage === 1
                ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 font-bold'
              }`}
          >
            <ChevronLeft size={16} />
          </button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
            <button
              key={number}
              onClick={() => paginate(number)}
              className={`w-10 h-10 rounded-lg font-bold transition-all shadow-sm ${currentPage === number
                  ? 'bg-gray-900 text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
            >
              {number}
            </button>
          ))}

          {/* Next Button */}
          <button
            onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className={`w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center transition-colors ${currentPage === totalPages
                ? 'bg-gray-50 text-gray-300 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 font-bold'
              }`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default MediaPage;

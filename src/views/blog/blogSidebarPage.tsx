/* eslint-disable @next/next/no-img-element */
import { NextPage } from "next";
import { User, Calendar, Heart, MessageCircle } from "lucide-react";
import Breadcrumb from "../Containers/Breadcrumb";

const LeftSidebar: NextPage = () => {
  return (
    <div className="bg-white font-sans">
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Blog Post Header */}
            <div className="mb-8">
              <div className="mb-6 rounded-2xl overflow-hidden shadow-lg aspect-video relative">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"
                  className="w-full h-full object-cover"
                  alt="Summer Fashion"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-md">Fashion</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                The Ultimate Guide to Summer Fashion Trends 2024
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-b border-gray-100 pb-8 mb-8 font-medium">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-gray-400" />
                  26 November 2023
                </div>
                <div className="flex items-center gap-2">
                  <User size={18} className="text-gray-400" />
                  Posted By : <span className="text-primary font-semibold">Sarah J.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart size={18} className="text-red-500" />
                  2.5k Hits
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle size={18} className="text-blue-500" />
                  45 Comments
                </div>
              </div>

              {/* Content */}
              <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed mb-12">
                <p className="mb-6 first-letter:text-4xl first-letter:font-bold first-letter:text-gray-900 first-letter:mr-1 first-letter:float-left">
                  Summer is just around the corner, and it's time to refresh your wardrobe with the season's hottest trends. From bold colors to breezy fabrics, 2024 is all about expressing yourself while staying cool. We've scoured the runways and street styles to bring you the ultimate guide to fashion this summer.
                </p>

                <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">1. Vibrant Colors and Prints</h3>
                <p className="mb-6">
                  Say goodbye to neutrals! This summer, vibrant hues like electric blue, sunset orange, and lime green are taking center stage. Don't be afraid to mix and match bold prints—florals, stripes, and geometric patterns are all in Vogue.
                </p>

                <blockquote className="bg-gray-50 border-l-4 border-primary p-6 rounded-r-lg italic text-lg text-gray-800 mb-6 shadow-sm">
                  "Fashion is the armor to survive the reality of everyday life." — Bill Cunningham
                </blockquote>

                <h3 className="text-2xl font-bold text-gray-900 mt-8 mb-4">2. Sustainable and Natural Fabrics</h3>
                <p className="mb-6">
                  Sustainability continues to be a major focus. Look for clothing made from organic cotton, linen, and hemp. These breathable materials are not only good for the planet but also perfect for keeping you comfortable in the heat.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                  <div className="rounded-xl overflow-hidden shadow-md h-64">
                    <img
                      src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      alt="Fashion Detail 1"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-md h-64">
                    <img
                      src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=80"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      alt="Fashion Detail 2"
                    />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Conclusion</h3>
                <p>
                  Whether you're planning a beach getaway or a city staycation, incorporating these trends will ensure you look chic and feel confident. Remember, the best accessory is your smile, so wear it often!
                </p>
              </div>
            </div>

            {/* Comments Section */}
            <div className="mb-12 border-t border-gray-100 pt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                Comments <span className="bg-gray-100 text-gray-700 text-sm py-1 px-3 rounded-full">3</span>
              </h3>
              <div className="space-y-6">
                {[
                  { name: "Emily Clark", date: "12 hours ago", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80", text: "I absolutely love the vibrant colors trend! Can't wait to try it out." },
                  { name: "Michael Chang", date: "1 day ago", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80", text: "Great article! Sustainable fashion is definitely the way forward." },
                  { name: "Jessica Smith", date: "2 days ago", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80", text: "Where can I find that orange dress in the first picture? It's stunning!" },
                ].map((comment, i) => (
                  <div key={i} className="flex gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-gray-100">
                      <img src={comment.img} alt={comment.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h6 className="font-bold text-gray-900">{comment.name}</h6>
                        <span className="text-xs text-gray-400">• {comment.date}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {comment.text}
                      </p>
                      <button className="text-primary text-sm font-bold mt-3 hover:underline flex items-center gap-1">
                        <MessageCircle size={14} /> Reply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leave Comment Form */}
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8 md:p-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Leave a Comment</h3>
              <p className="text-gray-500 mb-8 text-sm">Your email address will not be published. Required fields are marked *</p>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Name *</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white" placeholder="Enter your name" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email *</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white" placeholder="Enter your email" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Comment *</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white" placeholder="Write your comment..." required></textarea>
                </div>
                <button type="submit" className="w-full md:w-auto px-10 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2">
                  Post Comment
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeftSidebar;

import { NextPage } from "next";
import BlogPage from "./common/blogPage";
import MediaPage from "./common/mediaPage";

const LeftSidebar: NextPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 font-sans">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <BlogPage />

          {/* Main Content */}
          <div className="flex-1">
            <MediaPage />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;

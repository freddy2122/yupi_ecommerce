import { NextPage } from "next";
import MediaPage from "./common/mediaPage";

const NoSidebarPage: NextPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12 font-sans">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <MediaPage />
      </div>
    </div>
  );
};

export default NoSidebarPage;

import { useContext } from "react";
import { FilterContext } from "@/helpers/filter/filter.context";
import Sidebar from "./Sidebar";
import Collection from "./Collection";
import NewProduct from "./NewProduct";

const LeftSidebarCollection = () => {
  const { leftSidebarOpen } = useContext(FilterContext);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        <div
          className={`sticky top-24 h-fit transition-all duration-300 ${leftSidebarOpen ? "fixed inset-0 z-50 bg-white p-4 md:static md:p-0 md:block" : "hidden md:block"
            }`}
        >
          <Sidebar />
          <div className="mt-8">
            <NewProduct />
          </div>
        </div>

        <Collection cols="grid-cols-2 md:grid-cols-3 xl:grid-cols-4" layoutList="" />
      </div>
    </div>
  );
};

export default LeftSidebarCollection;

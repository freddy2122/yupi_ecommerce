import { NextPage } from "next";
import Slider from "react-slick";

const settings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 300,
  slidesToShow: 10,
  slidesToScroll: 10,
  responsive: [
    {
      breakpoint: 1700,
      settings: {
        slidesToShow: 8,
        slidesToScroll: 8,
      },
    },
    {
      breakpoint: 1367,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 6,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 5,
        infinite: true,
      },
    },
    {
      breakpoint: 800,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
  ],
};

const DiscountAvilable = [{ title: "10% off" }, { title: "under @99" }, { title: "free shipping" }, { title: "extra 10% off" }, { title: "$79 cashback" }, { title: "80% off" }, { title: "on sale" }, { title: "only $49" }, { title: "under @150" }, { title: "save money" }, { title: "80% off" }];

const DiscountCoupon: NextPage = () => {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-gray-100 px-4 py-4 sm:px-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 sm:text-base">Offres du moment</h3>
              <p className="mt-1 text-xs font-medium text-gray-500">Profite des meilleurs deals, mis à jour régulièrement.</p>
            </div>
          </div>

          <div className="px-2 py-4 sm:px-4">
            <div className="slide-10 no-arrow">
              <Slider {...settings}>
                {DiscountAvilable.map(function (data, i) {
                  return (
                    <div key={i} className="px-2">
                      <a
                        href="#"
                        className="group block rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-center shadow-sm transition hover:border-gray-300 hover:bg-white hover:shadow"
                      >
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-900 sm:text-sm">{data.title}</h4>
                        <p className="mt-1 text-[11px] font-medium text-gray-500 group-hover:text-gray-600">Voir l’offre</p>
                      </a>
                    </div>
                  );
                })}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscountCoupon;

"use client";

import { NextPage } from "next";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const SliderArrow = ({ direction, onClick }: { direction: "prev" | "next"; onClick?: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === "next" ? "Next" : "Previous"}
    className={`absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/95 p-2 text-neutral-900 shadow-sm ring-1 ring-black/10 transition hover:bg-white active:scale-95 ${
      direction === "next" ? "right-2" : "left-2"
    }`}
  >
    {direction === "next" ? (
      <ChevronRight className="h-5 w-5" aria-hidden="true" />
    ) : (
      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
    )}
  </button>
);

const settings = {
  arrows: true,
  dots: false,
  infinite: true,
  speed: 400,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4500,
  pauseOnHover: true,
  prevArrow: <SliderArrow direction="prev" />,
  nextArrow: <SliderArrow direction="next" />,
};

const Review = [
  {
    img: "/images/layout-1/testimonial.jpg",
    user: "mark jecno",
    review: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.",
  },
  {
    img: "/images/layout-1/testimonial.jpg",
    user: "mark jecno",
    review: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.",
  },
  {
    img: "/images/layout-1/testimonial.jpg",
    user: "mark jecno",
    review: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.",
  },
];
const Testimonial: NextPage = () => {
  return (
    <section className="bg-neutral-50 py-10 sm:py-12">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mb-4">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">Témoignages</h2>
          <p className="mt-1 text-sm font-medium text-neutral-600">Ce que disent nos clients.</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
          <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-secondary/10" />

          <Slider {...settings} className="relative">
            {Review.map((data, i) => (
              <div key={i} className="px-2">
                <div className="mx-auto max-w-3xl">
                  <div className="flex items-start gap-4">
                    <div className="h-14 w-14 overflow-hidden rounded-full ring-1 ring-black/10 sm:h-16 sm:w-16">
                      <img src={data.img} className="h-full w-full object-cover" alt={data.user} />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <h5 className="text-sm font-semibold text-neutral-900 sm:text-base">{data.user}</h5>
                          <div className="mt-1 flex items-center gap-1 text-secondary">
                            <span className="text-xs font-semibold">★★★★★</span>
                            <span className="text-xs font-medium text-neutral-500">(5.0)</span>
                          </div>
                        </div>
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary ring-1 ring-secondary/20">
                          <Quote className="h-5 w-5" aria-hidden="true" />
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">{data.review}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

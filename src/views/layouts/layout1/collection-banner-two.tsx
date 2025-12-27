"use client";

import { NextPage } from "next";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Col, Media, Row } from "@/reactstrap-shim";
import { fetchBanners, resolveImageSrc } from "@/services/apiService";

interface CollectionBannerProps {
  img: string;
  title: string;
  subTitle: string;
  btn: string;
  category: string;
}

interface Banners {
  banner: CollectionBannerProps;
}

const CollectionBannerList: React.FC<Banners> = ({ banner }) => {
  return (
    <Col>
      <div className="collection-banner-main banner-5 p-center">
        <div className="collection-img">
          <Media src={banner.img} className="bg-img  " alt="banner" />
        </div>
        <div className="collection-banner-contain ">
          <div className="sub-contain">
            <h3>{banner.title}</h3>
            <h4 dangerouslySetInnerHTML={{ __html: banner.subTitle }}></h4>
            <div className="shop">
              <Link
                className="btn btn-normal"
                href={{
                  pathname: "/collections/leftsidebar/",
                  query: {
                    category: banner.category,
                  },
                }}
              >
                {banner.btn}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Col>
  );
};

const CollectionBannerTwo: NextPage = () => {
  const [banners, setBanners] = useState<CollectionBannerProps[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const list = await fetchBanners();
        const mapped = (Array.isArray(list) ? list : []).slice(0, 1).map((b: any) => ({
          img: resolveImageSrc(b.Image),
          title: String(b.title1 || ""),
          subTitle: String(b.subTitle1 || b.sub_title1 || b.title2 || ""),
          btn: String(b.btn || "shop now"),
          category: String(b.category || ""),
        }));
        setBanners(mapped);
      } catch {
        setBanners([]);
      }
    };
    void load();
  }, []);

  return (
    <section className="collection-banner section-pb-space ">
      <div className="custom-container">
        <Row>
          {banners.map((banner, i) => (
            <CollectionBannerList banner={banner} key={i} />
          ))}
        </Row>
      </div>
    </section>
  );
};

export default CollectionBannerTwo;

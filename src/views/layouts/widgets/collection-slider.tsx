"use client";

import React, { useContext, useMemo } from "react";
import { NextPage } from "next";
import Slider from "react-slick";
import { Media } from "@/reactstrap-shim";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client";
import { CurrencyContext } from "../../../helpers/currency/CurrencyContext";

interface ProductCollection {
  collectionName: string;
}

interface ProductItem {
  collection: ProductCollection[];
}

interface ProductsQueryData {
  products: {
    items: ProductItem[];
  };
}

interface CollectionImage {
  src: string;
}

interface CollectionItem {
  id: string;
  title: string;
  price: number;
  discount: number;
  images: CollectionImage[];
}

interface CollectionQueryData {
  collection: CollectionItem[];
}

const GET_PRODUCTS = gql`
  query getProducts($type: CategoryType, $limit: Int!) {
    products(type: $type, limit: $limit) {
      items {
        id
        title
        collection {
          collectionName
        }
      }
    }
  }
`;

const GET_COLLECTION = gql`
  query getCollection($collection: String) {
    collection(collec: $collection) {
      id
      title
      price
      discount
      images {
        image_id
        id
        alt
        src
      }
    }
  }
`;

const bestSellerSetting = {
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 1,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const HotDeal: NextPage = () => {
  const currencyContext = useContext(CurrencyContext) as unknown as {
    selectedCurr: { symbol: string; value: number };
  };
  const { selectedCurr } = currencyContext;

  const { loading, data } = useQuery<ProductsQueryData>(GET_PRODUCTS, {
    variables: {
      type: "ALL",
      limit: 235,
    },
  });
  const { data: dataR } = useQuery<CollectionQueryData>(GET_COLLECTION, {
    variables: {
      collection: "new products",
    },
  });

  const collectionNames = useMemo(() => {
    const items = data?.products?.items ?? [];
    const set = new Set<string>();
    for (const item of items) {
      for (const c of item.collection ?? []) {
        if (typeof c.collectionName === "string") set.add(c.collectionName);
      }
    }
    return Array.from(set);
  }, [data]);

  return (
    <Slider {...bestSellerSetting}>
      {collectionNames.slice(0, 4).map((c, i) => (
        <div key={i}>
          <div className="media-banner border-0">
            <div className="media-banner-box">
              <div className="media-heading">
                <h5>{c}</h5>
              </div>
            </div>

            {dataR &&
              !loading &&
              dataR.collection.slice(0, 4).map((item: CollectionItem, i: number) => (
                <div key={i}>
                  <div className="media-banner-box">
                    <div className="media">
                      <Media src={`/images/${item.images?.[0]?.src ?? "pro3/3.jpg"}`} width="80" height="80" className="img-fluid " alt="banner" />
                      <div className="media-body">
                        <div className="media-contant">
                          <div>
                            <div className="rating">
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                            </div>
                            <p>{item.title}</p>
                            <h6>
                              {" "}
                              {selectedCurr.symbol}
                              {((item.price - item.price * (item.discount / 100)) * selectedCurr.value).toFixed(2)}{" "}
                              <span>
                                {selectedCurr.symbol}
                                {(item.price * selectedCurr.value).toFixed(2)}
                              </span>
                            </h6>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="media-banner-box">
                    <div className="media">
                      <Media src={`/images/${item.images?.[0]?.src ?? "pro3/3.jpg"}`} width="80" height="80" className="img-fluid " alt="banner" />
                      <div className="media-body">
                        <div className="media-contant">
                          <div>
                            <div className="rating">
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                            </div>
                            <p>{item.title}</p>
                            <h6>
                              {" "}
                              {selectedCurr.symbol}
                              {((item.price - item.price * (item.discount / 100)) * selectedCurr.value).toFixed(2)}{" "}
                              <span>
                                {selectedCurr.symbol}
                                {(item.price * selectedCurr.value).toFixed(2)}
                              </span>
                            </h6>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="media-banner-box">
                    <div className="media">
                      <Media src={`/images/${item.images?.[0]?.src ?? "pro3/3.jpg"}`} width="80" height="80" className="img-fluid " alt="banner" />
                      <div className="media-body">
                        <div className="media-contant">
                          <div>
                            <div className="rating">
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                              <i className="fa fa-star"></i>
                            </div>
                            <p>{item.title}</p>
                            <h6>
                              {" "}
                              {selectedCurr.symbol}
                              {((item.price - item.price * (item.discount / 100)) * selectedCurr.value).toFixed(2)}{" "}
                              <span>
                                {selectedCurr.symbol}
                                {(item.price * selectedCurr.value).toFixed(2)}
                              </span>
                            </h6>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                </div>
              ))}
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default HotDeal;

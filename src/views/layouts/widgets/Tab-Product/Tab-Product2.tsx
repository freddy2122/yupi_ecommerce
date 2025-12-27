"use client";

import { Skeleton } from "@/common/skeleton";
import { CartContext } from "@/helpers/cart/cart.context";
import { CompareContext } from "@/helpers/compare/compare.context";
import { WishlistContext } from "@/helpers/wishlist/wish.context";
import { gql, useQuery } from "@apollo/client";
import { NextPage } from "next";
import React, { useMemo, useState } from "react";
import Slider from "react-slick";
import { Col, Nav, NavItem, NavLink, Row, TabContent, TabPane } from "@/reactstrap-shim";
import ProductBox from "../Product-Box/productbox2";

interface ProductCollection {
  collectionName: string;
}

interface ProductItem {
  type: string;
  collection: ProductCollection[];
}

interface ProductsQueryData {
  products: {
    items: ProductItem[];
  };
}

type CollectionItem = Record<string, unknown> & {
  type?: string;
  new?: boolean;
};

interface CollectionQueryData {
  collection: CollectionItem[];
}

const settings = {
  arrows: true,
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 6,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1700,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 5,
        infinite: true,
      },
    },
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
        infinite: true,
      },
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
      },
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
  ],
};

const GET_PRODUCTS = gql`
  query getProducts($type: CategoryType, $limit: Int!) {
    products(type: $type, limit: $limit) {
      items {
        id
        title
        type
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
      description
      type
      brand
      category
      price
      new
      sale
      discount
      stock
      variants {
        id
        sku
        size
        color
        image_id
      }
      images {
        image_id
        id
        alt
        src
      }
    }
  }
`;

interface tabProduct2Props {
  type: Array<string>;
}

const TabProduct2: NextPage<tabProduct2Props> = ({ type }) => {
  const { addToWish } = React.useContext(WishlistContext) as unknown as {
    addToWish: (item: CollectionItem) => void;
  };
  const { addToCart } = React.useContext(CartContext) as unknown as {
    addToCart: (item: CollectionItem) => void;
  };
  const { addToCompare } = React.useContext(CompareContext) as unknown as {
    addToCompare: (item: CollectionItem) => void;
  };

  const [activeTab, setActiveTab] = useState("new products");

  const { loading, data } = useQuery<ProductsQueryData>(GET_PRODUCTS, {
    variables: {
      type: "ALL",
      limit: 235,
    },
  });

  const { data: dataR } = useQuery<CollectionQueryData>(GET_COLLECTION, {
    variables: {
      collection: activeTab,
    },
  });

  const collectionNames = useMemo(() => {
    const items = data?.products?.items ?? [];
    const set = new Set<string>();
    for (const item of items) {
      if (!type.includes(item.type)) continue;
      for (const c of item.collection ?? []) {
        if (typeof c.collectionName === "string" && c.collectionName !== "special products") {
          set.add(c.collectionName);
        }
      }
    }
    return Array.from(set);
  }, [data, type]);

  const filteredProducts = useMemo(() => {
    const list = dataR?.collection ?? [];
    return list.filter((itm) => typeof itm.type === "string" && type.includes(itm.type));
  }, [dataR, type]);

  return (
    <>
      <section className="section-pt-space">
        <div className="tab-product-main">
          <div className="tab-prodcut-contain">
            <Nav tabs>
              {collectionNames.map((c, i) => (
                <NavItem key={i}>
                  <NavLink className={activeTab === c ? "active" : ""} onClick={() => setActiveTab(c)}>
                    {c}
                  </NavLink>
                </NavItem>
              ))}
            </Nav>
          </div>
        </div>
      </section>
      <section className="section-py-space pb-0 ratio_square">
        <div className="custom-container addtocart_count">
          <Row>
            <Col className="pe-0">
              <TabContent activeTab={activeTab}>
                <TabPane tabId={activeTab}>
                  <div className="product product-slide-6 product-m no-arrow">
                    <div>
                      {!data || !data.products.items || data.products.items.length === 0 || loading ? (
                        <Skeleton />
                      ) : (
                        <Slider {...settings}>
                          {filteredProducts.map((itm, i) => (
                            <div key={i}>
                              <ProductBox
                                newLabel={Boolean(itm.new)}
                                {...itm}
                                item={itm}
                                addCart={() => addToCart(itm)}
                                addWish={() => addToWish(itm)}
                                addCompare={() => addToCompare(itm)}
                              />
                            </div>
                          ))}
                        </Slider>
                      )}
                    </div>
                  </div>
                </TabPane>
              </TabContent>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
};

export default TabProduct2;

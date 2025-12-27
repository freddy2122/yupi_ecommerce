/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { NextPage } from "next";
import { Container, Row, Col } from "@/reactstrap-shim";
import Breadcrumb from "../../views/Containers/Breadcrumb";
import ProductCardTailwind from "../layouts/widgets/Product-Box/ProductCardTailwind";
import { fetchAllProductsPaged, resolveImageSrc } from "@/services/apiService";

const SearchPage: NextPage = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any[]>([]);

  const hasMore = useMemo(() => products.length > 0 && products.length < total, [products.length, total]);

  const search = async (nextPage = 1, reset = true) => {
    const q = query.trim();
    if (!q) {
      setProducts([]);
      setTotal(0);
      setPage(1);
      return;
    }

    setLoading(true);
    try {
      const res = await fetchAllProductsPaged({ q, limit: 12, page: nextPage });
      const items = Array.isArray(res.items) ? res.items : [];

      const mapped = items.map((p: any) => ({
        ...p,
        images: Array.isArray(p.images) ? p.images.map((img: any) => (typeof img === "string" ? { src: resolveImageSrc(img) } : img)) : [],
        imgCover: resolveImageSrc(p.imgCover || p.Image || p.image || ""),
      }));

      setTotal(Number(res.total || 0));
      setPage(nextPage);
      setProducts((prev) => (reset ? mapped : [...prev, ...mapped]));
    } catch {
      setProducts([]);
      setTotal(0);
      setPage(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!query.trim()) {
      setProducts([]);
      setTotal(0);
      setPage(1);
    }
  }, [query]);

  return (
    <>
      {/* <!-- breadcrumb start --> */}
      <Breadcrumb title="search" parent="home" />
      {/* <!-- breadcrumb End --> */}

      {/* <!--section start--> */}
      <section className="authentication-page section-big-pt-space bg-light">
        <div className="custom-containe">
          <section className="search-block">
            <Container>
              <Row>
                <Col lg="6" className="offset-lg-3">
                  <form
                    className="form-header"
                    onSubmit={(e) => {
                      e.preventDefault();
                      void search(1, true);
                    }}
                  >
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        aria-label="Search"
                        placeholder="Search Products......"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      <div className="input-group-append">
                        <button className="btn btn-normal" type="submit" disabled={loading}>
                          <i className="fa fa-search"></i>Search
                        </button>
                      </div>
                    </div>
                  </form>
                </Col>
              </Row>
            </Container>
          </section>
        </div>
      </section>
      {/* <!-- section end --> */}

      <section className="section-big-py-space ratio_asos bg-light">
        <div className="custom-container">
          <div className="row search-product related-pro1">
            {products.length === 0 && !loading ? (
              <div className="w-100 text-center py-5 text-muted">No results</div>
            ) : (
              products.map((product, i) => (
                <Col xl="3" md="4" sm="6" key={i} className="mb-4">
                  <ProductCardTailwind product={product} />
                </Col>
              ))
            )}
          </div>

          {hasMore && (
            <div className="text-center mt-4">
              <button className="btn btn-normal" type="button" disabled={loading} onClick={() => void search(page + 1, false)}>
                {loading ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default SearchPage;

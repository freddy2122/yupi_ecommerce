"use client";

import { FC, useState } from "react";
import { NextPage } from "next";

interface FaqItem {
  qus: string;
  ans: string;
}

interface faqProps {
  faq: FaqItem[];
}

const faqData = [
  {
    qus: "How can I downgrade to an earlier version of Dummy Content?",
    ans: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    qus: "How can I upgrade from Shopify 2.5 to Shopify 3?",
    ans: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    qus: "Under what license are Regular Labs extensions released?",
    ans: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    qus: "What is the Regular Labs Library?",
    ans: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    qus: "Can I turn on/off some blocks on the page?",
    ans: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    qus: "What is included in the theme package?",
    ans: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
];

const FaqList: FC<faqProps> = ({ faq }) => {
  const [id, setId] = useState<number | null>(null);

  return (
    <>
      {faq.map((faqItem, i) => (
        <div key={i} className="border-b border-gray-200">
          <h3>
            <button
              className={`flex justify-between w-full text-left py-4 px-6 text-lg font-semibold text-gray-800 hover:bg-gray-100 focus:outline-none transition-colors duration-300 ${id === i ? "bg-gray-100" : ""}`}
              onClick={() => setId(id === i ? null : i)}
              aria-expanded={id === i ? "true" : "false"}
              aria-controls={`faq-${i}`}
            >
              {faqItem.qus}
              <span className="text-gray-500">{id === i ? "-" : "+"}</span>
            </button>
          </h3>
          <div
            id={`faq-${i}`}
            className={`overflow-hidden transition-all duration-300 ease-in-out ${id === i ? "max-h-screen py-4 px-6" : "max-h-0 py-0 px-6"}`}
          >
            <p className="text-gray-700">{faqItem.ans}</p>
          </div>
           
        </div>
      ))}
    </>
  );
};

const FaqPage: NextPage = () => {
  return (
    <>
      <section className="faq-section py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-center text-gray-900 mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <FaqList faq={faqData} />
          </div>
        </div>
      </section>
    </>
  );
};

export default FaqPage;

"use client";

import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import About from "@/views/pages/aboutUs";

const AboutPage: NextPage = () => {
  return (
    <Layout2Section>
      <About />
    </Layout2Section>
  );
};

export default AboutPage;

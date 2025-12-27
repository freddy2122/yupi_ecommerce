"use client"
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import CollectionNoSidebarTailwind from "@/views/Collections/CollectionNoSidebarTailwind";

const NoSidebar: NextPage = () => (
  <Layout2Section>
    <CollectionNoSidebarTailwind />
  </Layout2Section>
);

export default NoSidebar;

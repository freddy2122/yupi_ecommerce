"use client";
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Shipping from "@/views/pages/shipping";

const ShippingPage: NextPage = () => {
    return (
        <Layout2Section>
            <Shipping />
        </Layout2Section>
    );
};

export default ShippingPage;

"use client";
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Returns from "@/views/pages/returns";

const ReturnsPage: NextPage = () => {
    return (
        <Layout2Section>
            <Returns />
        </Layout2Section>
    );
};

export default ReturnsPage;

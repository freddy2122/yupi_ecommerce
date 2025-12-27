"use client";
import React from "react";
import { NextPage } from "next";
import Layout2Section from "@/views/layouts/layout2";
import Privacy from "@/views/pages/privacy";

const PrivacyPage: NextPage = () => {
    return (
        <Layout2Section>
            <Privacy />
        </Layout2Section>
    );
};

export default PrivacyPage;

"use client"
import React, { useState, useEffect } from "react";
import { NextPage } from "next";
import ProductDetailTailwind from "@/views/Products-Detail/ProductDetailTailwind";
import { Loader } from "lucide-react";
import { fetchProductById } from "@/services/apiService";

interface ProductPageProps {
    params: {
        id: string;
    };
}

const ProductPage: NextPage<ProductPageProps> = ({ params }) => {
    // Unwrap params using React.use() as it is a Promise in Next.js 15
    const unwrappedParams = React.use(params as any) as any;
    const id = unwrappedParams.id;

    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);

                console.log("Raw ID param:", id);
                // Handle slugified IDs (e.g. "7-product-name" -> "7") by parsing integer part
                const cleanId = String(parseInt(String(id)));
                console.log("Clean ID for fetch:", cleanId);

                // Use functional apiService
                const rawProduct: any = await fetchProductById(cleanId);

                // Map API keys to component keys
                const mappedProduct = {
                    ...rawProduct,
                    id: rawProduct._id || rawProduct.id,
                    newLabel: rawProduct.new,
                    images: Array.isArray(rawProduct.images)
                        ? rawProduct.images.map((img: any) => typeof img === 'string' ? { src: img } : img)
                        : []
                };

                setProduct(mappedProduct);
            } catch (err) {
                console.error("Failed to fetch product:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-white">
                <Loader className="animate-spin text-primary" size={40} />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
                <p className="text-gray-500">The product you are looking for does not exist.</p>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            <ProductDetailTailwind item={product} />
        </div>
    );
};

export default ProductPage;

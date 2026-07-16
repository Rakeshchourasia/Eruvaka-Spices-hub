import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";

const ProductDetailCard = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getProductById } = useProducts();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            const data = await getProductById(id);
            if (data) {
                setProduct(data);
            } else {
                navigate('/products'); // Redirect or show 404
            }
            setLoading(false);
        };
        fetchProduct();
    }, [id, getProductById, navigate]);

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!product) return null;

    return (
        <div className="container py-5">
            <div 
                className="bg-white rounded-4 shadow-sm p-4 p-lg-5" 
                style={{ border: "1px solid #f1f1f1" }}
            >
                <div className="row g-5 align-items-start">
                    <div className="col-12 col-lg-5">
                        <ProductGallery images={product.images} />
                    </div>
                    <div className="col-12 col-lg-7">
                        <ProductInfo product={product} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailCard;
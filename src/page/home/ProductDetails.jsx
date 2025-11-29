import React, { useEffect, useState } from "react";
import "./productDetails.css";
import "../../index.css";
import SlidProduct from "../../components/slidProducts/slidproduct";
import { useParams } from "react-router-dom";

import ProductImages from "../../components/slidProducts/ProductImages";
import ProductInfo from "../../components/slidProducts/ProductInfo";
import PageTransition from "../../components/PageTransition";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);

  // Fetch main product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Product not found:", error);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    const fetchData = async () => {
      if (!product?.category) return;

      try {
        const res = await fetch(
          `https://dummyjson.com/products/category/${product.category}`
        );
        const data = await res.json();
        setRelatedProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching related products:", error);
      } finally {
        setLoadingRelatedProducts(false);
      }
    };

    fetchData();
  }, [product?.category]);

  return (
    <PageTransition>
      <div>
        {product ? (
          <>
            <div className="item_details">
              <div className="container">
                <ProductImages product={product} />

                <ProductInfo product={product} />
              </div>
            </div>

            {!loadingRelatedProducts && relatedProducts.length > 0 && (
              <SlidProduct
                key={product.category}
                data={relatedProducts}
                tittle={product.category}
              />
            )}
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </PageTransition>
  );
}

export default ProductDetails;

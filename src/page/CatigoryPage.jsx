import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Product from "../components/slidProducts/Products.jsx";
import "./categorypage.css";
function CatigoryPage() {
  const { catigory } = useParams();
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/category/${catigory}`)
      .then((res) => res.json())
      .then((data) => {
        setCategoryProducts(data.products);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [catigory]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="category_products ">
      <div className="container">
        <div className="top_slide">
            <h2>{catigory} : {categoryProducts.limit}</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Molestias, voluptates?
            </p>
          </div>
        <div className="products">
          {categoryProducts.length > 0 ? (
            categoryProducts.map((item, index) => (
              <Product item={item} key={index} />
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CatigoryPage;

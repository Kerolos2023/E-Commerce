import React, { useEffect, useState } from "react";
import Swiper from "../../components/slidProducts/swiper";
import Slidproduct from "../../components/slidProducts/slidproduct";
import "./home.css";
import PageTransition from "../../components/PageTransition"
const categories = [
  "mens-watches",
  "smartphones",
  "mobile-accessories",
  "home-decoration",
  "furniture",
  "laptops",
  "sports-accessories",
];

function Home() {
  const [products, setProducts] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`
            );
            const data = await res.json();
            return { [category]: data.products };
          })
        );

        const productsData = Object.assign({}, ...results);
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <PageTransition>
      <div style={{ marginTop: "150px" }}>
        <Swiper />
        {categories.map((category) =>
          isLoading ? (
            <p key={category}>....loading</p>
          ) : (
            <Slidproduct
              key={category}
              tittle={category}
              data={products[category]}
            />
          )
        )}
      </div>
    </PageTransition>
  );
}

export default Home;

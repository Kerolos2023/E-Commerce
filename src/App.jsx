import React from "react";
import TopHeader from "./components/header/TopHeader.jsx";
import BtmHeader from "./components/header/BtmHeader.jsx";
import Home from "./page/home/Home.jsx";
import ProductDetails from "./page/home/ProductDetails.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./page/Cart/Cart.jsx";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/slidProducts/ScrollToTop.jsx";
import { AnimatePresence } from "framer-motion";
import CatigoryPage from "./page/CatigoryPage.jsx"
import SearchResults from "./components/SearchResults;.jsx";
import Favorites from "./page/Favorites.jsx";
function App() {
  return (
    <>
      <header>
        <TopHeader />
        <BtmHeader />
      </header>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#e9e9e9",
            borderRadius: "5px",
            padding: "14px",
          },
        }}
      />
      <ScrollToTop />
      <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="/products/category/:catigory" element={<CatigoryPage />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;

import React from "react";
import "./slidproduct.css";
import { Link } from "react-router-dom";
import {
  FaRegHeart,
  FaRegStarHalfStroke,
  FaShare,
  FaStar,
} from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Product({ item }) {
  const { cartItems, addToCart } = useContext(CartContext);
  const { faveItems, addfave, removeFromFave } = useContext(CartContext);

  const navigate = useNavigate();
  const isInCart = cartItems.some((i) => i.id === item.id);
  const isInFave = faveItems.some((i) => i.id === item.id);

  const handleAddToFave = () => {
    if(isInFave) {
      removeFromFave(item.id);
      toast.error(`${item.title} Item removed from Favorites`);
    }
    else{
      addfave(item)
      toast.success(`${item.title} added to Favorites`);
    }
  };
  const handleAddToCart = () => {
    addToCart(item);

    toast.success(
      <div className="toast-wrapper">
        <img src={item.images[0]} alt="" className="toast-img" />
        <div className="toast-content">
          <strong>{item.title}</strong>
          added to Cart
          <div>
            <button className="btn" onClick={() => navigate("/cart")}>
              View Cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 }
    );
  };

  return (
    <div className={`product ${isInCart ? "in-cart" : ""}`}>
      <span className="status-cart">{<FaCheck />} in cart</span>
      <Link to={`/products/${item.id}`}>
        <div className="img_product">
          <img src={item.images[0]} alt="erorr" />
        </div>
        <p className="name_product">{item.description}</p>
        <div className="stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaRegStarHalfStroke />
        </div>

        <p className="price">
          <span>$ {item.price}</span>
        </p>

        <button className={`bt`}></button>
      </Link>
      <div className="icons">
        <span className={isInCart ? "disabled" : ""} onClick={handleAddToCart}>
          <TiShoppingCart />
        </span>
        <span className={isInFave ? "added" : ""} onClick={handleAddToFave}>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default Product;

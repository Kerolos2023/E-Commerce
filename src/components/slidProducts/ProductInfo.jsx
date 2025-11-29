import { useContext } from "react";
import {
  FaRegHeart,
  FaRegStarHalfStroke,
  FaShare,
  FaStar,
} from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "../context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
function ProductInfo({ product }) {
  const { cartItems, setCartItems } = useContext(CartContext);
  const {addfave, removeFromFave, faveItems} = useContext(CartContext);
  const navigate = useNavigate();
  const isInCart = cartItems.some((item) => item.id === product.id);
const isInFave = faveItems.some((i) => i.id === product.id);

  const handleAddToFave = () => {
    if(isInFave) {
      removeFromFave(product.id);
      toast.error(`${product.title} Item removed from Favorites`);
    }
    else{
      addfave(product)
      toast.success(`${product.title} added to Favorites`);
    }
  };
  const AddToCart = () => {
    if (!isInCart) {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
      
      toast.success(
        <div className="toast-wrapper">
          <img src={product.images[0]} alt="" className="toast-img" />
          <div className="toast-content">
            <strong>{product.title}</strong> added to Cart
            <div>
              <button className="btn" onClick={() => navigate("/cart")}>
                View Cart
              </button>
            </div>
          </div>
        </div>,
        { duration: 3500 }
      );
    }
  };

  return (
    <div className="details_item">
      <h1 className="name">{product.title}</h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>
      <p className="price">$ {product.price}</p>
      <h5>
        Availability: <span>{product.availabilityStatus || "In stock"}</span>
      </h5>
      <h5>
        Brand: <span>{product.brand || "Unknown"}</span>
      </h5>
      <p className="desc">{product.description}</p>
      <h5 className="stock">
        <span>Hurry up! Only {product.stock} products left in stock.</span>
      </h5>
      
      <button
        className="btn"
        disabled={isInCart}
        onClick={AddToCart}
      >
        {isInCart ? "Already in Cart" : "Add to Cart"} <TiShoppingCart />
      </button>

      <div className="icons">
        <span className={isInFave ?  "added" : ""} onClick={handleAddToFave}><FaRegHeart /></span>
        <span><FaShare /></span>
      </div>
    </div>
  );
}

export default ProductInfo;

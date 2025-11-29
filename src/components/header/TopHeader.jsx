import Logo from "../../img/logo.png";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import "./header.css";
import {Link} from 'react-router-dom'
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import SarechBox from "./SarechBox";

function TopHeader() {
const {cartItems ,faveItems} = useContext(CartContext)
return (
  <div className="top_header">
    <nav className="navbar">
      <div className="container">
        <Link className="navbar-brand logo" to="/">
          <img src={Logo} alt="Logo" />
        </Link>

        <SarechBox />

        <div className="header_icons">
          <div className="icon">
            <Link to='/favorites'>
            <FaRegHeart />
            <span className="count">{faveItems.length}</span>
            </Link>
          </div>
          <div className="icon">
            <Link to={"/cart"}>
              <TiShoppingCart />
              <span className="count">{cartItems.length}</span></Link>
          </div>
        </div>
      </div>
    </nav>
  </div>
  );
}

export default TopHeader;

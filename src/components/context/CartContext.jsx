import React, { useState, createContext, useEffect } from "react";
import toast from "react-hot-toast";

export const CartContext = createContext();

export default function CartProvider({ children }) {



  const [faveItems, setFaveItems] = useState(() => {
    const savedFaves = localStorage.getItem("savedFaves");
    return savedFaves ? JSON.parse(savedFaves) : [];
  });


const addfave = (item) => {
  const isAlreadyFave = faveItems.some((fave) => fave.id === item.id);
  if (!isAlreadyFave) {
    setFaveItems((prevFaves) => [...prevFaves, item]);
  }
}

const removeFromFave = (id) => {
  setFaveItems((prevFaves) => prevFaves.filter((item) => item.id !== id));
}

  useEffect(() => {
    localStorage.setItem("savedFaves", JSON.stringify(faveItems));
  }, [faveItems]);








  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("savedCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const addToCart = (item) => {
    return setCartItems((prevItems) => [
      ...prevItems,
      { ...item, quantity: 1 },
    ]);
  };

  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("savedCart", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        setCartItems,
        faveItems,
        addfave,
        removeFromFave,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

import React, { createContext, useState } from "react";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {

  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (product) => {

    const exist = wishlist.find(
      item => item.id === product.id
    );

    if (exist) {
      return false;
    }

    setWishlist([...wishlist, product]);
    return true;
  };

  const removeFromWishlist = (id) => {

    setWishlist(
      wishlist.filter(item => item.id !== id)
    );

  };

  const isWishlist = (id) => {

    return wishlist.some(item => item.id === id);

  };

  return (

    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isWishlist,
      }}
    >

      {children}

    </WishlistContext.Provider>

  );

};
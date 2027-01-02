"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const hydratedRef = useRef(false);

  // Load wishlist from localStorage after mount without triggering cascading sync setState
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      hydratedRef.current = true;
      try {
        const saved = localStorage.getItem("vape_shop_noida_wishlist");
        if (saved) {
          setWishlist(JSON.parse(saved));
        }
      } catch {
        // Fallback
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (hydratedRef.current) {
      try {
        localStorage.setItem("vape_shop_noida_wishlist", JSON.stringify(wishlist));
      } catch {
        // Fallback
      }
    }
  }, [wishlist]);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          price: product.price,
          mrp: product.mrp,
          discount: product.discount,
          image: product.image,
          alt: product.alt,
        },
      ];
    });
  };

  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  const wishlistCount = wishlist.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}


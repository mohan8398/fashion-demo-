import { createContext, useState } from 'react';

export const WishlistContext = createContext({
  wishlistItems: [],
  toggleWishlistItem: () => {},
  isWishlisted: () => false,
});

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const toggleWishlistItem = (productId) => {
    setWishlistItems((items) =>
      items.includes(productId)
        ? items.filter((id) => id !== productId)
        : [...items, productId]
    );
  };

  const isWishlisted = (productId) => wishlistItems.includes(productId);

  return (
    <WishlistContext.Provider
      value={{ wishlistItems, toggleWishlistItem, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

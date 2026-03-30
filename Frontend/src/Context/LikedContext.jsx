import React, { createContext, useState, useContext, useEffect } from 'react';

const LikedContext = createContext();

export const LikedProvider = ({ children }) => {
  const [likedItems, setLikedItems] = useState(() => {
    // Load from localStorage on initial render
    const savedLiked = localStorage.getItem('liked');
    return savedLiked ? JSON.parse(savedLiked) : [];
  });

  // Save to localStorage whenever liked items change
  useEffect(() => {
    localStorage.setItem('liked', JSON.stringify(likedItems));
  }, [likedItems]);

  const addToLiked = (product) => {
    const alreadyLiked = likedItems.find(item => item.id === product.id);

    if (!alreadyLiked) {
      setLikedItems([...likedItems, product]);
    }
  };

  const removeFromLiked = (productId) => {
    setLikedItems(likedItems.filter(item => item.id !== productId));
  };

  const isLiked = (productId) => {
    return likedItems.some(item => item.id === productId);
  };

  const clearLiked = () => {
    setLikedItems([]);
  };

  const getTotalLiked = () => {
    return likedItems.length;
  };

  const toggleLiked = (product) => {
    if (isLiked(product.id)) {
      removeFromLiked(product.id);
    } else {
      addToLiked(product);
    }
  };

  return (
    <LikedContext.Provider value={{
      likedItems,
      addToLiked,
      removeFromLiked,
      isLiked,
      clearLiked,
      getTotalLiked,
      toggleLiked
    }}>
      {children}
    </LikedContext.Provider>
  );
};

export const useLiked = () => {
  const context = useContext(LikedContext);
  if (!context) {
    throw new Error('useLiked must be used within LikedProvider');
  }
  return context;
};

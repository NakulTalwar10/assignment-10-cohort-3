import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";

const FavouriteContext = createContext();

export const FavouriteProvider = ({ children }) => {
  const [favOpen, setFavOpen] = useState(false);
  const [favItems, setFavItems] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("favItems");
      if (stored) {
        setFavItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load favourites from localStorage:", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("favItems", JSON.stringify(favItems));
    } catch (e) {
      console.error("Failed to save favourites to localStorage:", e);
    }
  }, [favItems]);

  const toggleFav = useCallback(() => setFavOpen((prev) => !prev), []);
  const closeFav = useCallback(() => setFavOpen(false), []);
  const openFav = useCallback(() => setFavOpen(true), []);

  const addToFav = useCallback((product) => {
    setFavItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) return prev;
      return [...prev, product];
    });
  }, []);

  const removeFromFav = useCallback((productId) => {
    setFavItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const toggleFavItem = useCallback((product) => {
    setFavItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  }, []);

  const isFavourite = useCallback(
    (productId) => favItems.some((item) => item.id === productId),
    [favItems]
  );

  const totalFavItems = useMemo(() => favItems.length, [favItems]);

  const value = useMemo(
    () => ({
      favOpen,
      toggleFav,
      closeFav,
      openFav,
      favItems,
      addToFav,
      removeFromFav,
      toggleFavItem,
      isFavourite,
      totalFavItems,
    }),
    [
      favOpen,
      toggleFav,
      closeFav,
      openFav,
      favItems,
      addToFav,
      removeFromFav,
      toggleFavItem,
      isFavourite,
      totalFavItems,
    ]
  );

  return (
    <FavouriteContext.Provider value={value}>
      {children}
    </FavouriteContext.Provider>
  );
};

export const useFavourite = () => {
  const ctx = useContext(FavouriteContext);
  if (!ctx) {
    throw new Error("useFavourite must be used within a FavouriteProvider");
  }
  return ctx;
};

import { createContext, useState, useEffect } from "react";

export const BookContext = createContext();

export default function BookProvider({ children }) {

  const [favourites, setFavourites] = useState(() => {
    const savedFavourites = localStorage.getItem("favourites");
    return savedFavourites ? JSON.parse(savedFavourites) : [];
  });

  const [library, setLibrary] = useState(() => {
    const savedLibrary = localStorage.getItem("library");
    return savedLibrary ? JSON.parse(savedLibrary) : [];
  });

  // Save favourites whenever they change
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  // Save library whenever it changes
  useEffect(() => {
    localStorage.setItem("library", JSON.stringify(library));
  }, [library]);

  return (
    <BookContext.Provider
      value={{
        favourites,
        setFavourites,
        library,
        setLibrary
      }}
    >
      {children}
    </BookContext.Provider>
  );
}

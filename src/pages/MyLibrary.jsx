
import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import EmptyState from "../components/common/EmptyState";
import BookGrid from "../components/books/BookGrid";
import "./MyLibrary.css";

function MyLibrary() {
  const {
    library,
    setLibrary,
    favourites,
    setFavourites
  } = useContext(BookContext);

  // Remove a book only from My Library
  function removeFromLibrary(book) {
    setLibrary(
      library.filter((item) => item.key !== book.key)
    );
  }

  // Add or remove a book from Favourites
  function toggleFavourite(book) {
    const isAlreadyFavourite = favourites.some(
      (item) => item.key === book.key
    );

    if (isAlreadyFavourite) {
      setFavourites(
        favourites.filter((item) => item.key !== book.key)
      );
    } else {
      setFavourites([...favourites, book]);
    }
  }

  return (
    <main className="my-library-page">
      <h1>My Library</h1>

      {library.length === 0 ? (
        <EmptyState
          title="Your Library Is Empty"
          message="Add books to your library to organize your reading journey."
        />
      ) : (
        <BookGrid
  books={library}
  favourites={favourites}
  library={library}
  onToggleFavourite={toggleFavourite}
  onRemoveFromLibrary={removeFromLibrary}
/>
      )}
    </main>
  );
}

export default MyLibrary;

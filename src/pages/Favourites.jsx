
import "./Favourites.css";
import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import BookGrid from "../components/books/BookGrid";
import EmptyState from "../components/common/EmptyState";

function Favourites() {
  const { favourites, setFavourites } = useContext(BookContext);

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
    <main className="favourites-page">
      <h1>My Favourites</h1>
      <p>Your favourite books will be added here.</p>

      <section className="favourites-section">
        <h2>Your Favourite Books</h2>

        {favourites.length === 0 ? (
          <EmptyState
            title="No Favourite Books Yet"
            message="Explore books and click the heart to add your favourites."
          />
        ) : (
          <BookGrid
            books={favourites}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
          />
        )}
      </section>
    </main>
  );
}

export default Favourites;

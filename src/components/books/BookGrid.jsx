
import BookCard from "./BookCard";
import "./BookGrid.css";

function BookGrid({
  books,
  onToggleFavourite,
  favourites = [],
  library = [],
  onAddToLibrary,
  onRemoveFromLibrary
}) {
  return (
    <div className="book-grid">
      {books.map((book) => {
        const isFavourite = favourites.some(
          (fav) => fav.key === book.key
        );

        const isInLibrary = library.some(
          (item) => item.key === book.key
        );

        return (
          <BookCard
            book={book}
            workId={book.key}
            key={book.key}
            coverId={book.cover_i}
            title={book.title}
            author={book.author_name?.[0] || "Unknown Author"}
            firstPublishYear={book.first_publish_year}
            isFavourite={isFavourite}
            onToggleFavourite={onToggleFavourite}
            isInLibrary={isInLibrary}
            onAddToLibrary={onAddToLibrary}
            onRemoveFromLibrary={onRemoveFromLibrary}
          />
        );
      })}
    </div>
  );
}

export default BookGrid;

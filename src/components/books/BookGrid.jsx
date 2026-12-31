import BookCard from "./BookCard";
import "./BookGrid.css";

function BookGrid({ books, onToggleFavourite }) {
  // if (!books || books.length === 0) {
  //   return <p>No Books Found</p>;
  // }

  return (
    <div className="book-grid">
      {books.map((book) => {
        return (
          <BookCard
            workId = {book.key}
            key={book.key}
            coverId={book.cover_i}
            title={book.title}
            author={book.author_name?.[0] || "Unknown Author"}
            firstPublishYear={book.first_publish_year}
            isFavourite={book.isFavourite ?? false}
            onToggleFavourite={onToggleFavourite}
          />
        );
      })}
    </div>
  );
}

export default BookGrid;

import BookCover from "./BookCover";
import "./BookCard.css";
import { Link } from "react-router-dom";

function BookCard({
  coverId,
  title,
  author,
  firstPublishYear,
  isFavourite,
  onToggleFavourite,
  isInLibrary,
  onAddToLibrary,
  onRemoveFromLibrary,
  workId,
  book
}) {
  return (
    <div className="book-card">
      <Link to={`/books/${workId.replace("/works/", "")}`}>
        <BookCover coverId={coverId} title={title} />
        <p className="book-title">{title}</p>
      </Link>

      <p className="book-author">{author || "Unknown Author"}</p>
      <p className="book-year">
        {firstPublishYear ?? "Year Unknown"}
      </p>

      {/* Favourite button */}
      <button
        type="button"
        className="favourite-btn"
        onClick={() => onToggleFavourite(book)}
        aria-label={
          isFavourite ? "Remove from favourites" : "Add to favourites"
        }
        aria-pressed={isFavourite}
      >
        {isFavourite ? "♥" : "♡"}
      </button>

      {/* Add to My Library button */}
      {onAddToLibrary && (
        <button
          type="button"
          className="add-library-btn"
          onClick={() => onAddToLibrary(book)}
          disabled={isInLibrary}
        >
          {isInLibrary ? "Already in My Library" : "Add to My Library"}
        </button>
      )}

      {/* Remove from My Library button */}
      {onRemoveFromLibrary && (
        <button
          type="button"
          className="remove-library-btn"
          onClick={() => onRemoveFromLibrary(book)}
        >
          Remove from Library
        </button>
      )}
    </div>
  );
}

export default BookCard;

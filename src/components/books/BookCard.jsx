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
  workId
}) {
  return (
    <div className="book-card">
      <Link to={`/books/${workId.replace("/works/", "")}`}>
      <BookCover coverId={coverId} title={title} />
      <p className="book-title">{title}</p>
      </Link>
      <p className="book-author">{author || "Unknown Author"}</p>
      <p className="book-year">{firstPublishYear ?? "Year Unknown"}</p>
      <button
        type="button"
        className="favourite-btn"
        onClick={onToggleFavourite}
        aria-label={
          isFavourite ? "Remove from favourites" : "Add to favourites"
        }
        aria-pressed={isFavourite}
      >
        {isFavourite ? "♥" : "♡"}
      </button>
    </div>
  );
}

export default BookCard;

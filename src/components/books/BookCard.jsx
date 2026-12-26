import BookCover from "./BookCover";
import "./BookCard.css";

function BookCard({
  coverId,
  title,
  author,
  firstPublishYear,
  isFavourite,
  onToggleFavourite,
}) {
  return (
    <div className="book-card">
      <BookCover coverId={coverId} title={title} />
      <p className="book-title">{title}</p>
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

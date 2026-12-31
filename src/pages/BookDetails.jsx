import { useParams } from "react-router-dom";
import { getBookDetails } from "../services/openLibrary";
import { useState, useEffect } from "react";
import BookCover from "../components/books/BookCover";
import "./BookDetails.css";

function BookDetails() {
  const params = useParams();
  const workId = params.workId;
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    setBook(null);
    getBookDetails(workId)
      .then((data) => {
        setBook(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [workId]);

  function getDescription(description) {
    if (typeof description === "string") {
      return description.trim();
    }

    if (
      description &&
      typeof description === "object" &&
      typeof description.value === "string"
    ) {
      return description.value.trim();
    }

    return "";
  }

  return (
    <main className="book-details-page">
      {isLoading ? (
        <p className="book-details-loading">Loading Book details...</p>
      ) : error ? (
        <p className="book-details-error">{error}</p>
      ) : (
        <div className="book-details-container">
          <div className="book-details-cover">
            {book.covers && book.covers.length > 0 ? (
              <BookCover coverId={book.covers[0]} title={book.title} />
            ) : (
              <p className="book-details-fallback">No cover available.</p>
            )}
          </div>

          <div className="book-details-info">
            <h1 className="book-details-title">{book.title}</h1>

            <p className="book-details-description">
              {getDescription(book.description) ||
                "No description available."}
            </p>

            {book.subjects && book.subjects.length > 0 ? (
              book.subjects.join(", ")
            ) : (
              <p className="book-details-fallback">
                No subjects available.
              </p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default BookDetails;
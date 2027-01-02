
import SearchBar from "../components/common/SearchBar";
import { useState, useEffect, useContext } from "react";
import useDebounce from "../hooks/useDebounce";
import { searchBooks } from "../services/openLibrary";
import BookGrid from "../components/books/BookGrid";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import { useSearchParams } from "react-router-dom";
import "./Explore.css";
import { BookContext } from "../context/BookContext";

function Explore() {
  const {
    favourites,
    setFavourites,
    library,
    setLibrary
  } = useContext(BookContext);

  const [searchParams] = useSearchParams();

  const categoryFromUrl = searchParams.get("category");
  const authorFromUrl = searchParams.get("author");

  const [searchTerm, setSearchTerm] = useState(
    categoryFromUrl ? categoryFromUrl : authorFromUrl ? authorFromUrl : ""
  );

  const [searchType, setSearchType] = useState(
    categoryFromUrl ? "subject" : authorFromUrl ? "author" : "title"
  );

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalResults, setTotalResults] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  let totalPages = Math.ceil(totalResults / 20);

  // Favourite functionality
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

  // Add to My Library functionality
  function addToLibrary(book) {
    const isAlreadyInLibrary = library.some(
      (item) => item.key === book.key
    );

    if (!isAlreadyInLibrary) {
      setLibrary([...library, book]);
    }
  }

  useEffect(() => {
    let ignore = false;

    if (!debouncedSearchTerm.trim()) {
      setBooks([]);
      setError(null);
      setIsLoading(false);
      setTotalResults(0);
      return;
    }

    setIsLoading(true);
    setError(null);

    searchBooks(debouncedSearchTerm, searchType, currentPage)
      .then((data) => {
        if (!ignore) {
          setBooks(Array.isArray(data.docs) ? data.docs : []);
          setTotalResults(data.numFound);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message);
          setIsLoading(false);
          setBooks([]);
          setTotalResults(0);
        }
      });

    return () => {
      ignore = true;
    };
  }, [debouncedSearchTerm, searchType, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, searchType]);

  useEffect(() => {
    if (categoryFromUrl) {
      setSearchTerm(categoryFromUrl);
      setSearchType("subject");
    } else if (authorFromUrl) {
      setSearchTerm(authorFromUrl);
      setSearchType("author");
    } else {
      setSearchTerm("");
      setSearchType("title");
    }
  }, [categoryFromUrl, authorFromUrl]);

  return (
    <main className="explore-page">
      <h1>Explore books</h1>
      <p>Find your next favourite book from thousands of titles.</p>

      <section className="explore-search-section">
        <h2>Search Books</h2>

        <div className="explore-search">
          <select
            value={searchType}
            onChange={(event) => setSearchType(event.target.value)}
          >
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="subject">Subject</option>
          </select>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>
      </section>

      <section className="explore-results-section">
        <h2>Search Results</h2>
        <p>Browse the books that match your search.</p>

        <div className="explore-results">
          {debouncedSearchTerm.trim() &&
            !isLoading &&
            !error &&
            totalResults > 0 && (
              <>
                <p>Total results: {totalResults}</p>
                <p>Page {currentPage} of {totalPages}</p>
              </>
            )}

          {isLoading ? (
            <Loader />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : books.length === 0 && debouncedSearchTerm.trim() ? (
            <EmptyState
              title="No Books Found"
              message="Try searching with a different title, author, or subject."
            />
          ) : debouncedSearchTerm.trim() ? (
            <BookGrid
              books={books}
              onToggleFavourite={toggleFavourite}
              favourites={favourites}
              library={library}
              onAddToLibrary={addToLibrary}
            />
          ) : null}

          <div className="explore-pagination">
            {debouncedSearchTerm.trim() &&
              !isLoading &&
              !error &&
              totalPages > 1 && (
                <>
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((prev) => prev - 1)}
                  >
                    Previous
                  </button>

                  <button
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </>
              )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Explore;

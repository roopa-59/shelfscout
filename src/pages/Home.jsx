
import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { searchBooks, searchAuthors } from "../services/openLibrary";

import BookGrid from "../components/books/BookGrid";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";

import "./Home.css";
import { BookContext } from "../context/BookContext";

function Home() {
  const navigate = useNavigate();

  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [authors, setAuthors] = useState([]);
  const [isAuthorsLoading, setIsAuthorsLoading] = useState(true);
  const [authorsError, setAuthorsError] = useState(null);

  const [recentBooks, setRecentBooks] = useState([]);
  const [isRecentLoading, setIsRecentLoading] = useState(true);
  const [recentError, setRecentError] = useState(null);

  const categories = [
    "fiction",
    "fantasy",
    "romance",
    "mystery",
    "science fiction",
    "history",
  ];

  const categoryLabels = [
    "Fiction",
    "Fantasy",
    "Romance",
    "Mystery",
    "Science Fiction",
    "History",
  ];

  const popularAuthors = [
    "J.K. Rowling",
    "Jane Austen",
    "Agatha Christie",
    "George Orwell",
    "Paulo Coelho",
    "R.K. Narayan",
  ];

  const {
    favourites,
    setFavourites,
    library,
    setLibrary
  } = useContext(BookContext);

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

  // Featured books
  useEffect(() => {
    searchBooks("fiction", "subject")
      .then((data) => {
        setFeaturedBooks(data.docs);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  // Popular authors
  useEffect(() => {
    Promise.all(
      popularAuthors.map((author) => {
        return searchAuthors(author);
      })
    )
      .then((results) => {
        const authorData = results
          .map((result) => result.docs?.[0])
          .filter(Boolean);

        setAuthors(authorData);
        setIsAuthorsLoading(false);
      })
      .catch((err) => {
        setAuthorsError(err.message);
        setIsAuthorsLoading(false);
      });
  }, []);

  // Recently added books
  useEffect(() => {
    searchBooks("fiction", "subject")
      .then((data) => {
        const sortedBooks = [...data.docs].sort(
          (a, b) => (b.first_publish_year || 0) - (a.first_publish_year || 0)
        );

        setRecentBooks(sortedBooks.slice(0, 8));
        setIsRecentLoading(false);
      })
      .catch((err) => {
        setRecentError(err.message);
        setIsRecentLoading(false);
      });
  }, []);

  function handleCategoryClick(category) {
    navigate(`/explore?category=${encodeURIComponent(category)}`);
  }

  function handleAuthorClick(author) {
    navigate(`/explore?author=${encodeURIComponent(author)}`);
  }

  return (
    <main className="home-page">

      {/* Hero */}
      <section className="hero">
        <h1>Discover Your Next Favourite Book</h1>

        <p>
          A place to discover books and manage a personal reading journey.
        </p>

        <button onClick={() => navigate("/explore")}>
          Explore Books
        </button>
      </section>

      {/* Featured Books */}
      <section className="home-section">
        <h2>Featured Books</h2>
        <p>Handpicked books to inspire your next read.</p>

        {isLoading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <BookGrid
            books={featuredBooks}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
            library={library}
            onAddToLibrary={addToLibrary}
          />
        )}
      </section>

      {/* Browse by Category */}
      <section className="home-section">
        <h2>Browse by Category</h2>

        <div className="category-grid">
          {categoryLabels.map((label, index) => (
            <button
              key={label}
              data-category={categories[index]}
              onClick={() => handleCategoryClick(categories[index])}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Popular Authors */}
      <section className="home-section">
        <h2>Popular Authors</h2>

        {isAuthorsLoading ? (
          <Loader />
        ) : authorsError ? (
          <ErrorMessage message={authorsError} />
        ) : authors.length === 0 ? (
          <EmptyState
            title="No Authors Found"
            message="We couldn't find author information right now."
          />
        ) : (
          <div className="author-grid">
            {authors.map((author) => (
              <button
                key={author.key}
                className="author-card"
                onClick={() => handleAuthorClick(author.name)}
              >
                <h3>{author.name}</h3>

                {author.top_work && (
                  <p>Popular work: {author.top_work}</p>
                )}

                {author.work_count !== undefined && (
                  <p>{author.work_count} works</p>
                )}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Recently Added Books */}
      <section className="home-section">
        <h2>Recently Added Books</h2>
        <p>Explore books with recent publication years.</p>

        {isRecentLoading ? (
          <Loader />
        ) : recentError ? (
          <ErrorMessage message={recentError} />
        ) : (
          <BookGrid
            books={recentBooks}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
            library={library}
            onAddToLibrary={addToLibrary}
          />
        )}
      </section>

    </main>
  );
}

export default Home;

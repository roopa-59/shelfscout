import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BookGrid from "./components/books/BookGrid";
import Loader from "./components/common/Loader";
import SearchBar from "./components/common/SearchBar";
import ErrorMessage from "./components/common/ErrorMessage";
import useDebounce from "./hooks/useDebounce";
import { searchBooks } from "./services/openLibrary";

function App() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("title");

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    if (!debouncedSearchTerm) {
      setBooks([]);
      setIsLoading(false);
      return;
    }

    searchBooks(debouncedSearchTerm, searchType)
      .then((data) => {

        const bookData = Array.isArray(data)
          ? data
          : Array.isArray(data?.docs)
          ? data.docs
          : [];
          

        if (searchType === "author") {
  const filteredBooks = bookData.filter((book) =>
    book.author_name?.some((author) =>
      author.toLowerCase().replace(/\s/g, "") ===
      debouncedSearchTerm.toLowerCase().replace(/\s/g, "")
    )
  );

  if (filteredBooks.length === 0) {
    console.log("No books found for this author.");
  }

  setBooks(filteredBooks);
} else {
  setBooks(bookData);
}
        setIsLoading(false);
      })
      .catch((error) => {
        setError(error);
        console.error(error);
        setIsLoading(false);
      });
  }, [debouncedSearchTerm, searchType]);

  return (
    <main className="app">
      <Navbar />

      <section className="hero container">
        <h1>ShelfScout</h1>
        <p>Your next favourite book is waiting.</p>

        <select
          value={searchType}
          onChange={(event) => setSearchType(event.target.value)}
        >
          <option value="title">Title</option>
          <option value="author">Author</option>
        </select>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          
        />

        {isLoading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error.message} />
        ) : (
          <BookGrid books={books} />
        )}
      </section>

      <Footer />
    </main>
  );
}

export default App;
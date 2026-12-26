import { useState } from "react";
import "./App.css";
import BookCard from "./components/books/BookCard";
import Navbar from "./components/layout/Navbar";

function App() {
  const [hobbitFavourite, setHobbitFavourite] = useState(true);
  const [prideFavourite, setPrideFavourite] = useState(false);

  return (
    <main className="app">
      <Navbar />

      <section className="hero container">
        <h1>ShelfScout</h1>
        <p>Your next favourite book is waiting.</p>
      </section>

      <section className="books-container container">
        <BookCard
          coverId={14627509}
          title="The Hobbit"
          author="J. R. R. Tolkien"
          firstPublishYear={1937}
          isFavourite={hobbitFavourite}
          onToggleFavourite={() =>
            setHobbitFavourite((prev) => !prev)
          }
        />

        <BookCard
          coverId={8231856}
          title="Pride and Prejudice"
          author="Jane Austen"
          firstPublishYear={1813}
          isFavourite={prideFavourite}
          onToggleFavourite={() =>
            setPrideFavourite((prev) => !prev)
          }
        />
      </section>
    </main>
  );
}

export default App;
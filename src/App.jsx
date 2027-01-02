import "./App.css";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Explore from "./pages/Explore";
import { Route, Routes } from "react-router-dom";


import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import Favourites from "./pages/Favourites";
import MyLibrary from "./pages/MyLibrary";

function App() {
  return (
    <main className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element ={<Explore />} />
        <Route path="/books/:workId" element={<BookDetails />}/>
        <Route path="/favourites" element={<Favourites/>} />
        <Route path="/my-library" element={<MyLibrary />} />
      </Routes>

      <Footer />
    </main>
  );
}

export default App;
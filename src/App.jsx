import "./App.css";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";

function App() {
  return (
    <main className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>

      <Footer />
    </main>
  );
}

export default App;

import "./App.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

function App() {
  

  return (
    <main className="app">
      <Navbar />

      <section className="hero container">
        <h1>ShelfScout</h1>
        <p>Your next favourite book is waiting.</p>        
      </section>

      <Footer />
    </main>
  );
}

export default App;
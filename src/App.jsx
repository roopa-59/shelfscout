
import './App.css'
import BookCover from './components/books/BookCover'
import Navbar from './components/layout/Navbar'

function App() {
  return (
    <main className="app">
      <Navbar />
      <section className='hero container'>
        <h1>ShelfScout</h1>
      <p>Your next favourite book is waiting.</p>
      <BookCover coverId={12059372} title={"Harry Potter and the Philosopher's Stone"}/>
      </section>
    </main>
  )
}

export default App

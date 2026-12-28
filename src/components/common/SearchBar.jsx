import "./SearchBar.css";

function SearchBar({ searchTerm, onSearchChange, onSubmit }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }
  function handleChange(event){
    onSearchChange(event.target.value);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-input"
        placeholder="Search books, authors, or subjects..."
        aria-label="Search books, authors, or subjects"
        type="text"
        value={searchTerm}
        onChange={handleChange}
      />

      <button className="search-button" type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
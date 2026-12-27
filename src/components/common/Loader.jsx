import "./Loader.css";

function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true"></div>
      <p>Loading books...</p>
    </div>
  );
}

export default Loader;
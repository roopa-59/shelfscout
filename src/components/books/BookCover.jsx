import { useState } from "react";
import "./BookCover.css"

function BookCover({coverId,title}) {
    const baseUrl = "https://covers.openlibrary.org/b/id";
    const imageSize = "M.jpg";
    const [error,setError] = useState(false);
    function handleError(){
      setError(true);
    }
  return (
    <div className="book-cover">
        {coverId && !error? (<img onError={handleError} src={`${baseUrl}/${coverId}-${imageSize}`} alt={title} loading="lazy"/>):(<div className="book-placeholder">No Cover</div>)}
    </div>
  )
}

export default BookCover
export async function searchBooks(query, searchType = "title", page = 1) {
  const url = `https://openlibrary.org/search.json?${searchType}=${encodeURIComponent(query)}&limit=20&page=${page}`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 503) {
      throw new Error("Open Library is temporarily unavailable. Please try again.");
    }

    throw new Error(`Failed to fetch books: ${response.status}`);
  }

  const data = await response.json();

  return data;
}

export async function searchAuthors(query) {
  const url = `https://openlibrary.org/search/authors.json?q=${encodeURIComponent(query)}`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 503) {
      throw new Error("Open Library is temporarily unavailable. Please try again.");
    }

    throw new Error(`Failed to fetch popular authors: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function getBookDetails(workId){
  const url = `https://openlibrary.org/works/${workId}.json`
  const response = await fetch(url);
  if(!response.ok) {
    throw new Error("failed to fetch book details")
  }
  const data = await response.json();
  return data;
}
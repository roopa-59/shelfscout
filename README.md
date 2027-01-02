# 📚 ShelfScout

**Discover books. Build your reading journey.**

ShelfScout is a responsive book discovery and personal library web application built with React. It allows users to explore books, search for titles and authors, view book details, save favourites, and maintain a personal book collection.

## 🌟 Features

### 🏠 Home
- Discover featured and recently added books.
- Browse books by category.
- Explore popular authors.
- Add books to Favourites and My Library.

### 🔍 Explore
- Search books using title, author, or subject.
- Browse books by category.
- Explore books by popular authors.
- Navigate search results using pagination.
- View individual book details.

### 📖 Book Details
- View book covers and titles.
- Explore author and publication information.
- View book descriptions and subjects.

### ❤️ Favourites
- Add books to Favourites.
- Remove books from Favourites.
- View all saved favourite books.
- Display an empty state when no favourites exist.

### 📚 My Library
- Add books to a personal library.
- Prevent duplicate book entries.
- Remove books from the library.
- Display all saved books in one place.

### 💾 Data Persistence
- Uses React Context API for shared application state.
- Uses browser localStorage to preserve Favourites and My Library after refreshing the page.

### 📱 Responsive Design
- Responsive layouts for desktop, tablet, and mobile devices.
- Consistent styling and reusable components.

## 🛠️ Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Context API
- React Hooks
- Open Library API
- Vite
- Git and GitHub
- localStorage

## 🌐 API

ShelfScout uses the **[Open Library API](https://openlibrary.org/developers/api)** to retrieve book information.

API endpoints used include:
- Book Search: `/search.json`
- Author Search: `/search/authors.json`
- Book Details: `/works/{workId}.json`

## 📂 Project Structure

```text
shelfscout/
├── public/
├── src/
│   ├── components/
│   │   ├── books/
│   │   ├── common/
│   │   └── layout/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## ⚙️ Installation and Setup

Follow these steps to run ShelfScout locally.

**1. Clone the repository**

```bash
git clone https://github.com/roopa-59/shelfscout.git
```

**2. Navigate to the project directory**

```bash
cd shelfscout
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Create a production build**

```bash
npm run build
```

## 🧠 Key Concepts Practised

Through this project, I practised:

- Building reusable React components.
- Managing state with `useState`.
- Sharing application state using Context API.
- Handling side effects with `useEffect`.
- Fetching data from external APIs.
- Implementing search with debouncing.
- Managing URL parameters and page navigation.
- Implementing client-side routing with React Router.
- Persisting application data using localStorage.
- Creating responsive layouts with CSS.
- Using Git and GitHub for version control.

## 🚀 Live Demo

[View ShelfScout](https://shelfscout-psi.vercel.app/favourites)

## 👩‍💻 Author

**Roopalakshmi V**

GitHub: [@roopa-59](https://github.com/roopa-59)

---

*Discover books. Build your reading journey.*
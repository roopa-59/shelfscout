import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";


import "./index.css";
import App from "./App.jsx";
import BookProvider from "./context/BookContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BookProvider>
      <BrowserRouter>
      <App />
    </BrowserRouter>
    </BookProvider>
  </StrictMode>
);
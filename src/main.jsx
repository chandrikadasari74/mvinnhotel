import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ContentProvider } from "./context/ContentContext";
import { AppProvider } from "./context/AppContext";
import App from "./App";
import "./styles.css";
import "./extra.css";
createRoot(document.getElementById("root")).render(
  <BrowserRouter><ContentProvider><AppProvider><AuthProvider><App /></AuthProvider></AppProvider></ContentProvider></BrowserRouter>
);

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import Layout from "./components/Layout";
import Redirect from "./components/Redirect";
import { LanguageProvider } from "./components/LanguageProvider";
import Collaborations from "./pages/Collaborations";
import Contact from "./pages/Contact";
import CV from "./pages/CV";
import Learn from "./pages/Learn";
import Library from "./pages/Library";
import LibraryPiece from "./pages/LibraryPiece";
import NotFound from "./pages/NotFound";
import "./index.css";
import "./App.css";

const redirects = {
  "/museo": "/biblioteca",
  "/museo/:id": "/biblioteca/:id",
  "/collaborations": "/media-kit",
  "/colaboraciones": "/media-kit",
  "/coalboraciones": "/media-kit",
  "/comunidad": "/biblioteca?estante=comunidad",
  "/comunidades": "/biblioteca?estante=comunidad",
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<App />} />
            <Route path="/aprende" element={<Learn />} />
            <Route path="/media-kit" element={<Collaborations />} />
            <Route path="/biblioteca" element={<Library />} />
            <Route path="/biblioteca/:id" element={<LibraryPiece />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/cv" element={<CV />} />
            {Object.entries(redirects).map(([from, to]) => <Route key={from} path={from} element={<Redirect to={to} />} />)}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  </React.StrictMode>
);

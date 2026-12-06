import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import BlogLayout from "./components/blogs/BlogLayout";
import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import BlogPost from "./pages/BlogPost";
import "./styles/variables.css";
import "./styles/globals.css";
import AboutMePage from "./pages/AboutMePage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />

        <Route path="blogs" element={<BlogLayout />}>
          <Route index element={<Blogs />} />
          <Route path=":slug" element={<BlogPost />} />
        </Route>

        <Route path="about">
          <Route index element={<AboutMePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

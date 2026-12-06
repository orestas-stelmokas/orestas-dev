import { Outlet } from "react-router";
import Header from "../layout/Header";
import "../../styles/blog.css";

function BlogLayout() {
  return (
    <>
      <Header />
      <main className="blog-page">
        <Outlet />
      </main>
    </>
  );
}

export default BlogLayout;

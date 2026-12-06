import { useEffect, useState } from "react";
import { client } from "../lib/sanity";
import { POSTS_QUERY } from "../lib/queries";
import BlogCard from "../components/blogs/BlogCard";
import type { PostSummary } from "../types/blog";

function Blogs() {
  const [posts, setPosts] = useState<PostSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    client
      .fetch<PostSummary[]>(POSTS_QUERY)
      .then(setPosts)
      .catch(() => setHasError(true))
      .finally(() => setLoading(false));
  }, []);

  let message: string | undefined;
  if (loading) message = "Loading posts...";
  else if (hasError) message = "Failed to load posts.";
  else if (posts.length === 0) message = "No posts published yet.";

  return (
    <section className="blogs-index">
      <h1>Blogs</h1>

      {message ? (
        <p className="blogs-message" role="status">
          {message}
        </p>
      ) : (
        <div className="blogs-grid">
          {posts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Blogs;

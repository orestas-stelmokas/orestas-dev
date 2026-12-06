import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { client, urlFor } from "../lib/sanity";
import { POST_QUERY } from "../lib/queries";
import BlogContent from "../components/blogs/BlogContent";
import type { Post } from "../types/blog";

function BlogPost() {
  const { slug } = useParams();

  return (
    <article className="blog-post">
      <Link to="/blogs" className="blog-back-link">
        Back to blogs
      </Link>
      {slug ? <PostBySlug key={slug} slug={slug} /> : <p>Post not found.</p>}
    </article>
  );
}

function PostBySlug({ slug }: { slug: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    client
      .fetch<Post | null>(POST_QUERY, { slug })
      .then((data) => {
        if (active) setPost(data);
      })
      .catch(() => {
        if (active) setHasError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <p role="status">Loading post...</p>;
  if (hasError) return <p role="status">Failed to load post.</p>;
  if (!post) return <p role="status">Post not found.</p>;

  return (
    <>
      <header className="blog-post-header">
        <h1>{post.title}</h1>

        <div className="blog-author">
          {post.author?.image?.asset && (
            <img
              src={urlFor(post.author.image).width(80).height(80).url()}
              alt={post.author.name ?? ""}
            />
          )}

          {post.author?.name && <span>{post.author.name}</span>}

          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-GB")}
            </time>
          )}
        </div>
      </header>

      {post.mainImage?.asset && (
        <img
          className="blog-cover"
          src={urlFor(post.mainImage).width(1200).auto("format").url()}
          alt={post.title ?? ""}
        />
      )}

      <BlogContent body={post.body} />
    </>
  );
}

export default BlogPost;

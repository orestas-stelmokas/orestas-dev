import { Link } from "react-router";
import { urlFor } from "../../lib/sanity";
import type { PostSummary } from "../../types/blog";

function BlogCard({ post }: { post: PostSummary }) {
  return (
    <Link to={`/blogs/${post.slug.current}`} className="blog-card">
      {post.mainImage?.asset && (
        <img
          src={urlFor(post.mainImage).width(600).auto("format").url()}
          alt={post.title ?? ""}
          loading="lazy"
        />
      )}

      <div className="blog-card-content">
        <div className="blog-categories">
          {post.categories?.map((category) => (
            category?.title && <span key={category._id}>{category.title}</span>
          ))}
        </div>

        <h2>{post.title}</h2>

        <div className="blog-card-meta">
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-GB")}
            </time>
          )}
          {post.author?.name && <span>{post.author.name}</span>}
        </div>
      </div>
    </Link>
  );
}

export default BlogCard;

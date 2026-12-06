import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "../../lib/sanity";
import type { Post, PostBodyBlock } from "../../types/blog";

const components: PortableTextComponents<PostBodyBlock> = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;

      return (
        <figure>
          <img
            src={urlFor(value).width(1200).auto("format").url()}
            alt={value.alt || ""}
            loading="lazy"
          />
        </figure>
      );
    },
  },
};

function BlogContent({ body }: { body: Post["body"] }) {
  return (
    <div className="blog-content">
      <PortableText
        value={Array.isArray(body) ? body : []}
        components={components}
      />
    </div>
  );
}

export default BlogContent;

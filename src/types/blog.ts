import type { SanityImageLike } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";

export interface Author {
  name: string | null;
  image: SanityImageLike | null;
}

export interface Category {
  _id: string;
  title: string | null;
}

export interface PostSummary {
  _id: string;
  title: string | null;

  slug: {
    current: string;
  };

  mainImage: SanityImageLike | null;
  publishedAt: string | null;
  author: Author | null;
  categories: (Category | null)[] | null;
}

export type PostBodyBlock =
  | PortableTextBlock
  | (SanityImageLike & {
      _type: "image";
      _key?: string;
      alt?: string | null;
    });

export interface Post extends PostSummary {
  body: PostBodyBlock[] | null;
}

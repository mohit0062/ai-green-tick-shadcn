/**
 * Blog content shown on /blog (static until a CMS is connected).
 * The dummy template posts were removed. Add the real articles to FEATURED_POSTS / LATEST_POSTS.
 */
export type BlogPost = {
  title: string;
  excerpt?: string;
  image: string;
  category: string;
  author?: string;
  date: string;
  href: string;
};

export const FEATURED_POSTS: BlogPost[] = [];

export const LATEST_POSTS: BlogPost[] = [];

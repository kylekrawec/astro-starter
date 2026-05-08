export type Meta = {
  title: string;
  description: string;
  canonical?: string;
  author?: string;
  noindex?: boolean;
  type?: 'website' | 'article';
} & (
    | { image?: undefined; imageAlt?: undefined }
    | { image: string; imageAlt: string }
  );

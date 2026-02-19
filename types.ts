
export type InputType = 'text' | 'number' | 'paragraph' | 'multi-select' | 'radio' | 'email' | 'tel';

export interface Question {
  id: number;
  question: string;
  subtitle: string;
  microcopy: string;
  type: InputType;
  options?: string[];
  validation?: {
    minItems?: number;
    maxItems?: number;
    pattern?: string;
    errorMessage?: string;
  };
}

export interface FormData {
  [key: number]: string | string[] | number;
}

export interface Submission {
  id: string;
  data: FormData;
  timestamp: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: 'Legal Insight' | 'Property Law' | 'Corporate' | 'Civil Procedure' | 'Real Estate Advisory' | 'Document Processing';
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
  alt: string;
  // SEO Metadata
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  canonicalUrl?: string;
}

export interface PillarPage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  content: string;
  faqs: { q: string; a: string }[];
  relatedArticles: string[]; // slugs
}

export interface ServiceDetail {
  id: string;
  slug: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
  ctaText: string;
}

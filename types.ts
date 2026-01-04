
export interface SubCategory {
  name: string;
  items: { label: string; href: string }[];
}

export interface FeaturedContent {
  title: string;
  subtitle: string;
  imageUrl: string;
  link: string;
  category: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: {
    sections: {
      title: string;
      items: { label: string; href: string }[];
    }[];
    featured?: FeaturedContent;
  };
}

export type BlockType = 'text' | 'image' | 'table' | 'chart' | 'heading' | 'spacer';

export interface ContentBlock {
  id: string;
  type: BlockType;
  // Text & Heading properties
  content?: string;
  fontSize?: 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
  textColor?: string;
  highlightColor?: string;
  alignment?: 'left' | 'center' | 'right' | 'justify';
  // Spacing / Spacer properties
  spacingAfter?: number; // in pixels
  // Image properties
  url?: string;
  caption?: string;
  // Table properties
  headers?: string[];
  rows?: string[][];
  // Chart properties
  chartTitle?: string;
  chartType?: 'bar' | 'line' | 'pie';
  chartData?: { label: string; value: number }[];
}

export interface ArticleAuthor {
  id: string;
  name: string;
  role: string;
  image?: string;
  email?: string;
  linkedin?: string;
  bio?: string;
  // Added to support sorting and metadata in Admin Portal
  created_at?: number;
}

export interface ArticleCard {
  id: string;
  category: string;
  title: string;
  description: string;
  contentBlocks?: ContentBlock[];
  imageUrl: string; // Thumbnail
  heroImageUrl?: string; // Hero/Banner
  tag?: string;
  authors?: ArticleAuthor[]; // Multi-author support
  pdfUrl?: string;
  publishDate?: string;
  readTime?: string;
  impact?: string;
  // Fix: Added created_at property to ArticleCard interface to resolve sort errors in App.tsx
  created_at?: number;
  // Legacy fields
  authorName?: string;
  authorRole?: string;
  authorImage?: string;
  authorEmail?: string;
  authorLinkedin?: string;
  authorWhatsapp?: string;
  authorBio?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface Office {
  id: string;
  city: string;
  country: string;
  region: 'Americas' | 'EMEA' | 'APAC' | 'India';
  address: string;
  phone: string;
  email: string;
  partnerName: string;
  partnerTitle: string;
  imageUrl: string;
  coordinates: { lat: number; lng: number };
  // Added to support sorting and metadata in Admin Portal
  created_at?: number;
}

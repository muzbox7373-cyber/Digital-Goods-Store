export enum Category {
  ALL = 'ALL',
  TEMPLATE = 'TEMPLATE',
  EBOOK = 'EBOOK',
  SNIPPET = 'SNIPPET'
}

export interface Product {
  id: string;
  title: string;
  price: number;
  category: Category;
  description: string;
  longDescription: string;
  tags: string[];
  imageUrl: string;
  author: string;
  features: string[];
  techStack: string[];
}

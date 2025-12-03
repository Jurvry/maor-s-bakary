export interface Product {
  id: string;
  name: string;
  name_he?: string;
  description: string;
  description_he?: string;
  price: number;
  category: 'cake' | 'pastry' | 'bread' | 'seasonal';
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
  customNotes?: string;
}

export interface CustomCakeProposal {
  title: string;
  description: string;
  ingredients: string[];
  estimatedPrice: number;
  reasoning: string;
}

export enum Page {
  HOME = 'HOME',
  MENU = 'MENU',
  CUSTOM = 'CUSTOM',
  ABOUT = 'ABOUT'
}

export type Language = 'en' | 'he';
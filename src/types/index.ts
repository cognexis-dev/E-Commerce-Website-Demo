export type PlantCategory = 
  | 'Indoor Plants'
  | 'Outdoor Plants'
  | 'Succulents & Cactus'
  | 'Flowering Plants'
  | 'Air Purifying Plants'
  | 'Hanging Plants'
  | 'Fruit Plants'
  | 'Gardening Accessories';

export interface Plant {
  id: string;
  name: string;
  botanicalName: string;
  category: PlantCategory;
  price: number; // In INR (₹)
  originalPrice?: number;
  description: string;
  longDescription: string;
  image: string;
  secondaryImage?: string;
  sunlight: 'Low to Medium Light' | 'Bright Indirect Light' | 'Direct Sunlight' | 'Partial Shade';
  watering: 'Once a week' | 'When top 2 inches dry' | 'Twice a week' | 'Low (every 2-3 weeks)';
  difficulty: 'Easy Care' | 'Moderate' | 'Beginner Friendly';
  airPurifying: boolean;
  petFriendly: boolean;
  potSize: string;
  bestseller?: boolean;
  featured?: boolean;
  idealFor: string;
}

export interface CartItem {
  plant: Plant;
  quantity: number;
}

export interface Testimonial {
  id: string;
  author: string;
  city: string;
  quote: string;
  plantPurchased: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: 'Indoor' | 'Outdoor' | 'Exotic' | 'Nursery';
}

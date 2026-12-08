import { PlantCategory } from '../types';
import { BOTANICAL_ASSETS } from './assets';

export interface CategoryInfo {
  name: PlantCategory;
  description: string;
  count: number;
  image: string;
  tagline: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Indoor Plants',
    description: 'Sculptural foliage that thrives in living rooms, bedrooms, and home workspaces.',
    count: 24,
    image: BOTANICAL_ASSETS.categoryMonsteraPotted,
    tagline: 'Lush Living Decor'
  },
  {
    name: 'Outdoor Plants',
    description: 'Resilient sun-loving greenery and shrubs curated for Indian balconies and terraces.',
    count: 18,
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=700&q=80',
    tagline: 'Balcony & Terrace'
  },
  {
    name: 'Succulents & Cactus',
    description: 'Geometric drought-tolerant gems requiring minimal water and abundant bright sun.',
    count: 15,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=700&q=80',
    tagline: 'Sculptural & Hardy'
  },
  {
    name: 'Flowering Plants',
    description: 'Seasonal blooms and aromatic perennials bringing natural color and sweet fragrance.',
    count: 16,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&w=700&q=80',
    tagline: 'Vibrant Blossoms'
  },
  {
    name: 'Air Purifying Plants',
    description: 'NASA-recommended green champions that scrub VOCs and replenish indoor oxygen.',
    count: 14,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?auto=format&fit=crop&w=700&q=80',
    tagline: 'Natural Air Filters'
  },
  {
    name: 'Hanging Plants',
    description: 'Dramatic trailing vines and cascading foliage for ceiling hooks, walls, and ledges.',
    count: 12,
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=700&q=80',
    tagline: 'Cascading Foliage'
  },
  {
    name: 'Fruit Plants',
    description: 'Container-friendly and grafted orchard varieties for homegrown organic harvest.',
    count: 10,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=80',
    tagline: 'Homegrown Bounty'
  },
  {
    name: 'Gardening Accessories',
    description: 'Artisan terracotta planters, organic potting soils, neem fertilizers, and brass shears.',
    count: 22,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80',
    tagline: 'Pots, Soil & Tools'
  }
];

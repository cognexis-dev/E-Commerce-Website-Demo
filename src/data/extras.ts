import { Testimonial, GalleryItem } from '../types';
import { BOTANICAL_ASSETS } from './assets';

export const BUSINESS_INFO = {
  nurseryName: 'RAMVAN NURSERY',
  owner: 'RAJAT MORVADIYA',
  phone: '+91 9999999999',
  phoneDisplay: '+91 99999 99999',
  email: 'ramvannursery@gmail.com',
  instagram: '@ramvan_nursery',
  instagramUrl: 'https://www.instagram.com/ramvan_nursery/',
  whatsappUrl: 'https://wa.me/919999999999',
  telUrl: 'tel:+919999999999',
  mailUrl: 'mailto:ramvannursery@gmail.com'
};

export const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Sunita P.',
    city: 'Plant Enthusiast',
    quote: 'The Monstera and Peace Lily arrived in peak condition with vigorous root growth. Rajat personally shared watering guidance for our balcony conditions.',
    plantPurchased: 'Monstera Deliciosa & Peace Lily'
  },
  {
    id: 'test-2',
    author: 'Vikram S.',
    city: 'Home Decorator',
    quote: 'Finding genuinely acclimatized indoor palms in such vibrant health transformed our living room. You can tell every specimen is nurtured with genuine care.',
    plantPurchased: 'Areca Palm & Snake Plant'
  },
  {
    id: 'test-3',
    author: 'Meera D.',
    city: 'Urban Gardener',
    quote: 'Exceptional communication on WhatsApp and healthy plants. The fluted terracotta pots are gorgeous and complement the foliage perfectly.',
    plantPurchased: 'Jade Succulent & Terracotta Planters'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sunlit Living Sanctuary',
    subtitle: 'Monstera & Areca Palm styling in modern home',
    image: BOTANICAL_ASSETS.heroLuxuryIndoorGarden,
    tag: 'Indoor'
  },
  {
    id: 'gal-2',
    title: 'The Botanical Nursery Room',
    subtitle: 'Curated tropical houseplants acclimating naturally',
    image: BOTANICAL_ASSETS.featuredCollectionBotanical,
    tag: 'Nursery'
  },
  {
    id: 'gal-3',
    title: 'Glasshouse Care Aisles',
    subtitle: 'Hand-tended ferns and foliage bathed in morning light',
    image: BOTANICAL_ASSETS.aboutNurseryGreenhouse,
    tag: 'Nursery'
  },
  {
    id: 'gal-4',
    title: 'Tropical Emerald Canopy',
    subtitle: 'Rich leaf patterns and moisture-rich tropical foliage',
    image: BOTANICAL_ASSETS.finalCtaTropicalFoliage,
    tag: 'Exotic'
  },
  {
    id: 'gal-5',
    title: 'Desktop Potted Monstera',
    subtitle: 'Clean minimalist stone pedestal presentation',
    image: BOTANICAL_ASSETS.categoryMonsteraPotted,
    tag: 'Indoor'
  },
  {
    id: 'gal-6',
    title: 'Terrace Flowering Haven',
    subtitle: 'Resilient outdoor sun-loving shrubs in full bloom',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80',
    tag: 'Outdoor'
  }
];

export const PLANT_CARE_GUIDES = [
  {
    id: 'watering',
    title: 'Watering Tips',
    shortTip: 'Feel the top 2 inches of soil before watering. Deep watering beats shallow daily misting.',
    iconName: 'Droplets',
    fullDetails: [
      'The Golden Finger Rule: Insert your index finger 2 inches into the soil. If it feels cool and damp, delay watering for 2 more days.',
      'Always water until liquid drains through bottom drainage holes to promote deep, healthy root systems.',
      'Reduce watering frequency by 40% during winter and rainy monsoon months when evaporation drops.',
      'Use room temperature water; cold tap water can cause root shock in tropical varieties like Fiddle Leaf Fig and Monstera.'
    ]
  },
  {
    id: 'sunlight',
    title: 'Sunlight Requirements',
    shortTip: 'Differentiate direct scorching sun from gentle filtered bright indirect daylight.',
    iconName: 'Sun',
    fullDetails: [
      'Bright Indirect Light: A spot 3-5 feet away from an east or north window, or filtered through sheer linen curtains.',
      'Low Light Tolerance: Snake Plants and ZZ Plants adapt well to moderate interior lighting away from direct windows.',
      'Direct Sun Lovers: Bougainvillea, Jade, and Dwarf Mango require 4-6 hours of unfiltered direct Indian sunshine.',
      'Rotate your potted plants 90 degrees every fortnight to ensure balanced 360-degree foliage growth.'
    ]
  },
  {
    id: 'soil',
    title: 'Soil & Fertilizers',
    shortTip: 'Porous, well-draining soil blends with vermicompost and perlite keep roots healthy.',
    iconName: 'Layers',
    fullDetails: [
      'Ideal Tropical Potting Mix: 40% garden soil, 30% coco peat or leaf mold, 20% vermicompost, and 10% perlite/sand for drainage.',
      'Feed actively growing plants with mild organic seaweed liquid extract or compost tea once every 3-4 weeks.',
      'Avoid chemical fertilizers during extreme summer heatwaves or dormant winter months to prevent root burn.',
      'Neem cake powder mixed into the topsoil naturally repels subterranean fungus gnats and soil pests.'
    ]
  },
  {
    id: 'maintenance',
    title: 'Plant Maintenance',
    shortTip: 'Gentle leaf dusting, pest inspection, and timely pruning keep plants flourishing.',
    iconName: 'Scissors',
    fullDetails: [
      'Dust Accumulation: Wipe broad leaves (Ficus, Monstera) gently with a damp cotton cloth once a month so stomata can breathe.',
      'Pruning Discipline: Snip yellowing or dry lower leaves with sanitized shears to redirect vital nutrients to new bud growth.',
      'Pest Prevention: Spray organic neem oil emulsion (5ml neem oil + 2 drops mild soap in 1L water) once a month.',
      'Repotting: Upgrade to a pot only 2 inches wider when roots start circling the bottom drainage holes (typically every 18-24 months).'
    ]
  }
];

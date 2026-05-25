export type Venue = {
  id: string;
  name: string;
  description: string;
  price: number;
  capacity: number;
  category: string;
  xl_picture_url: string;
  medium_url: string;
  latitude: number;
  longitude: number;
  review_scores_rating: number;
  cuisines: string[];
  eventTypes: string[];
};

// ─── Venue Categories ────────────────────────────────────────────────────────
export const venueCategories = [
  { name: 'Banquet Halls', icon: '🏛️' },
  { name: 'Outdoor Lawns', icon: '🌿' },
  { name: 'Resorts',       icon: '🏨' },
  { name: 'Beachfront',    icon: '🏖️' },
  { name: 'Farmhouses',    icon: '🏡' },
  { name: 'Rooftops',      icon: '🌆' },
];

// ─── Event Types ─────────────────────────────────────────────────────────────
export const eventTypes = [
  { name: 'Birthday',    icon: '🎂' },
  { name: 'Wedding',     icon: '💍' },
  { name: 'Anniversary', icon: '🥂' },
  { name: 'Corporate',   icon: '💼' },
  { name: 'Engagement',  icon: '💝' },
  { name: 'Baby Shower', icon: '🍼' },
];

// ─── Cuisines ─────────────────────────────────────────────────────────────────
export const cuisines = [
  { name: 'Indian',        icon: '🍛' },
  { name: 'Chinese',       icon: '🥡' },
  { name: 'Asian',         icon: '🍜' },
  { name: 'Continental',   icon: '🍝' },
  { name: 'Mediterranean', icon: '🥗' },
  { name: 'Mexican',       icon: '🌮' },
];

// ─── Mock Venues ──────────────────────────────────────────────────────────────
export const mockVenues: Venue[] = [
  {
    id: '1',
    name: 'The Grand Emerald Banquet',
    description: 'A luxurious indoor banquet hall perfect for large weddings and corporate galas. High ceilings and imported crystal chandeliers.',
    price: 2500,
    capacity: 500,
    category: 'Banquet Halls',
    xl_picture_url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2000&auto=format&fit=crop',
    medium_url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop',
    latitude: 52.51,
    longitude: 13.4,
    review_scores_rating: 98,
    cuisines: ['Indian', 'Continental', 'Asian'],
    eventTypes: ['Wedding', 'Corporate', 'Anniversary'],
  },
  {
    id: '2',
    name: 'Symphony Outdoor Lawns',
    description: 'Breathtaking open-air lawn right outside the city limits. Beautiful in the evening under fairy lights.',
    price: 1800,
    capacity: 800,
    category: 'Outdoor Lawns',
    xl_picture_url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2000&auto=format&fit=crop',
    medium_url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop',
    latitude: 52.52,
    longitude: 13.39,
    review_scores_rating: 92,
    cuisines: ['Indian', 'Mexican', 'Continental'],
    eventTypes: ['Birthday', 'Engagement', 'Baby Shower'],
  },
  {
    id: '3',
    name: 'Oceanview Beachfront Resort',
    description: 'A stunning coastal resort offering the perfect destination wedding vibe right by the ocean.',
    price: 3500,
    capacity: 300,
    category: 'Beachfront',
    xl_picture_url: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=2000&auto=format&fit=crop',
    medium_url: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=800&auto=format&fit=crop',
    latitude: 52.50,
    longitude: 13.41,
    review_scores_rating: 95,
    cuisines: ['Mediterranean', 'Asian', 'Continental'],
    eventTypes: ['Wedding', 'Anniversary', 'Engagement'],
  },
  {
    id: '4',
    name: 'Whispering Pines Farmhouse',
    description: 'An intimate, highly aesthetic farmhouse. Ideal for private parties, haldi ceremonies, and small gatherings.',
    price: 900,
    capacity: 100,
    category: 'Farmhouses',
    xl_picture_url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2000&auto=format&fit=crop',
    medium_url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop',
    latitude: 52.49,
    longitude: 13.38,
    review_scores_rating: 88,
    cuisines: ['Indian', 'Chinese'],
    eventTypes: ['Birthday', 'Baby Shower', 'Corporate'],
  },
];

// Top venues by rating for "Most Popular" section
export const mockPopularVenues = [...mockVenues].sort(
  (a, b) => b.review_scores_rating - a.review_scores_rating
);

export const mockFeaturesGeo = {
  type: 'FeatureCollection',
  features: mockVenues.map(venue => ({
    type: 'Feature',
    geometry: {
      type: 'Point',
      coordinates: [venue.longitude, venue.latitude]
    },
    properties: {
      id: venue.id,
      price: venue.price,
      latitude: venue.latitude,
      longitude: venue.longitude
    }
  }))
};

export type FoodPackage = {
  id: string;
  name: string;
  description: string;
  price_per_person: number;
  image_url: string;
};

export const mockFoodPackages: FoodPackage[] = [
  {
    id: 'f1',
    name: 'Standard Buffet',
    description: '3 Appetizers, 2 Mains, 1 Dessert, Unlimited Soft Drinks.',
    price_per_person: 25,
    image_url: 'https://images.unsplash.com/photo-1544025162-8316dfa996f2?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'f2',
    name: 'Premium Feast',
    description: '5 Appetizers, Live Counters, 4 Mains, 3 Desserts.',
    price_per_person: 45,
    image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'f3',
    name: 'Continental Mix',
    description: 'Italian & Mexican fusion dishes with a beautiful dessert spread.',
    price_per_person: 35,
    image_url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop'
  }
];

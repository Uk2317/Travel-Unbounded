/**
 * destinations.ts
 *
 * Static destination data for the travel website.
 * This data is hardcoded per the assignment requirements — no database
 * needed for destination/pricing information.
 *
 * Each destination includes: id, name, country, Unsplash image URL,
 * short description, starting price (INR), and category (india/international).
 *
 * Exported as filtered arrays for easy consumption by page components.
 */

/** Type definition for a single travel destination. */
export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  price: number;
  category: "india" | "international";
}

const destinations: Destination[] = [
  // India Destinations
  {
    id: "kerala",
    name: "Kerala",
    country: "India",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    description: "Explore the enchanting backwaters, lush tea plantations, and pristine beaches of God's Own Country.",
    price: 25000,
    category: "india",
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    country: "India",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
    description: "Discover snow-capped mountains, ancient monasteries, and charming hill stations in the lap of the Himalayas.",
    price: 22000,
    category: "india",
  },
  {
    id: "ladakh",
    name: "Ladakh",
    country: "India",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "Experience the stark beauty of high-altitude deserts, crystal-clear lakes, and ancient Buddhist monasteries.",
    price: 35000,
    category: "india",
  },
  {
    id: "andaman",
    name: "Andaman",
    country: "India",
    image: "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&q=80",
    description: "Dive into turquoise waters, explore coral reefs, and relax on untouched white-sand beaches.",
    price: 30000,
    category: "india",
  },
  {
    id: "goa",
    name: "Goa",
    country: "India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    description: "Enjoy sun-soaked beaches, vibrant nightlife, Portuguese heritage, and delicious seafood cuisine.",
    price: 18000,
    category: "india",
  },
  // International Destinations
  {
    id: "kenya",
    name: "Kenya",
    country: "Kenya",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80",
    description: "Witness the Great Migration, spot the Big Five on safari, and experience the magic of the Masai Mara.",
    price: 150000,
    category: "international",
  },
  {
    id: "vietnam",
    name: "Vietnam",
    country: "Vietnam",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
    description: "Cruise through Ha Long Bay, explore ancient towns, and savour world-renowned street food.",
    price: 85000,
    category: "international",
  },
  {
    id: "tanzania",
    name: "Tanzania",
    country: "Tanzania",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    description: "Experience the Serengeti's endless plains, climb Kilimanjaro, and relax on Zanzibar's spice-scented shores.",
    price: 160000,
    category: "international",
  },
  {
    id: "iceland",
    name: "Iceland",
    country: "Iceland",
    image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=800&q=80",
    description: "Chase the Northern Lights, bathe in geothermal hot springs, and explore dramatic volcanic landscapes.",
    price: 180000,
    category: "international",
  },
  {
    id: "sri-lanka",
    name: "Sri Lanka",
    country: "Sri Lanka",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    description: "Wander through tea plantations, discover ancient ruins, and spot elephants in the wild.",
    price: 55000,
    category: "international",
  },
];

export const indiaDestinations = destinations.filter((d) => d.category === "india");
export const internationalDestinations = destinations.filter((d) => d.category === "international");
export default destinations;

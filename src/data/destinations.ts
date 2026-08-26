export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  price: string;
  category: 'india' | 'international';
}

export const destinations: Destination[] = [
  {
    id: 'ind-1',
    name: 'Kerala',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop',
    description: "Experience the serene backwaters, lush green landscapes, and rich cultural heritage of God's Own Country.",
    price: '₹24,999',
    category: 'india',
  },
  {
    id: 'ind-2',
    name: 'Himachal Pradesh',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
    description: 'Majestic mountains, picturesque valleys, and a perfect escape into nature.',
    price: '₹18,500',
    category: 'india',
  },
  {
    id: 'ind-3',
    name: 'Ladakh',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1595844730298-b960fa25e9e3?q=80&w=1000&auto=format&fit=crop',
    description: 'Explore the land of high passes, crystal clear lakes, and ancient monasteries.',
    price: '₹35,000',
    category: 'india',
  },
  {
    id: 'ind-4',
    name: 'Andaman',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1599307222359-536966a012a6?q=80&w=1000&auto=format&fit=crop',
    description: 'Pristine beaches, clear blue waters, and vibrant marine life await you.',
    price: '₹42,000',
    category: 'india',
  },
  {
    id: 'ind-5',
    name: 'Goa',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop',
    description: 'Sun, sand, and sea! Enjoy the vibrant nightlife and beautiful Portuguese architecture.',
    price: '₹15,000',
    category: 'india',
  },
  {
    id: 'int-1',
    name: 'Kenya',
    country: 'Kenya',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop',
    description: 'Witness the Great Migration and spot the Big Five in the legendary Masai Mara.',
    price: '₹1,20,000',
    category: 'international',
  },
  {
    id: 'int-2',
    name: 'Vietnam',
    country: 'Vietnam',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1000&auto=format&fit=crop',
    description: 'Cruise the emerald waters of Ha Long Bay and explore rich history and street food.',
    price: '₹65,000',
    category: 'international',
  },
  {
    id: 'int-3',
    name: 'Tanzania',
    country: 'Tanzania',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop',
    description: 'Vast plains of the Serengeti, Mount Kilimanjaro, and endless wildlife.',
    price: '₹1,50,000',
    category: 'international',
  },
  {
    id: 'int-4',
    name: 'Iceland',
    country: 'Iceland',
    image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=1000&auto=format&fit=crop',
    description: 'Chase the Northern Lights and marvel at stunning waterfalls and glaciers.',
    price: '₹2,10,000',
    category: 'international',
  },
  {
    id: 'int-5',
    name: 'Sri Lanka',
    country: 'Sri Lanka',
    image: 'https://images.unsplash.com/photo-1586227740560-8cf2732c1531?q=80&w=1000&auto=format&fit=crop',
    description: 'Lush tea plantations, ancient temples, and beautiful southern coast beaches.',
    price: '₹45,000',
    category: 'international',
  }
];

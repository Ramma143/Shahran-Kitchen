export const MENU_CATEGORIES = ['All', 'Biryani', 'Combos', 'Kebabs', 'Beverages', 'Desserts'];

export const MENU_ITEMS = [
  {
    id: 1,
    name: 'Royal Chicken Biryani',
    description: 'Aromatic basmati rice cooked with tender chicken pieces, blended with our secret spices.',
    price: 32,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
    tags: ['Bestseller', 'Spicy'],
    rating: 4.8,
    reviews: 1420
  },
  {
    id: 2,
    name: 'Awadhi Mutton Biryani',
    description: 'Slow-cooked mutton with fragrant rice, saffron, and rich caramelized onions.',
    price: 45,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop',
    tags: ['Premium'],
    rating: 4.9,
    reviews: 890
  },
  {
    id: 3,
    name: 'Paneer Tikka Biryani',
    description: 'Chargrilled paneer cubes layered with spiced basmati rice and fresh mint.',
    price: 28,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1644704040974-94e80efcd2e5?q=80&w=800&auto=format&fit=crop',
    tags: ['Vegetarian'],
    rating: 4.6,
    reviews: 450
  },
  {
    id: 4,
    name: 'Family Feast Combo',
    description: '2x Chicken Biryani, 4x Chicken Tikka, Raita, Salan, and 2L Cola. Ideal for 3-4 people.',
    price: 85,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1616480112480-2fa227cf463c?q=80&w=800&auto=format&fit=crop',
    tags: ['Bestseller'],
    rating: 4.7,
    reviews: 320
  },
  {
    id: 5,
    name: 'Mutton Seekh Kebab (4pcs)',
    description: 'Minced mutton skewers infused with garlic and fresh coriander, char-grilled.',
    price: 22,
    category: 'Kebabs',
    image: 'https://images.unsplash.com/photo-1599487405230-67ee83db0ee2?q=80&w=800&auto=format&fit=crop',
    tags: ['New'],
    rating: 4.5,
    reviews: 110
  },
  {
    id: 6,
    name: 'Classic Gulab Jamun',
    description: 'Soft, melt-in-mouth milk dumplings soaked in cardamom-flavored sugar syrup.',
    price: 12,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1598215439218-f776bfd6e5d5?q=80&w=800&auto=format&fit=crop',
    tags: [],
    rating: 4.8,
    reviews: 550
  }
];

export const LOCATIONS = [
  {
    id: 'karama',
    name: 'Karama Hub',
    address: 'Street 4B, Al Karama, Dubai',
    timings: '11:00 AM - 02:00 AM',
    phone: '+971 50 123 4567'
  },
  {
    id: 'nahda',
    name: 'Al Nahda Kitchen',
    address: 'Amman St, Al Nahda 1, Dubai',
    timings: '11:00 AM - 01:00 AM',
    phone: '+971 50 234 5678'
  },
  {
    id: 'qasimiya',
    name: 'Qasimiya Branch',
    address: 'King Faisal St, Al Qasimiya, Sharjah',
    timings: '11:00 AM - 12:00 AM',
    phone: '+971 50 345 6789'
  }
];

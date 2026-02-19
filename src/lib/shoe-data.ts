export type Product = {
  id: string;
  name: string;
  brand: string;
  type: string;
  color: string;
  availableSizes: string[];
  price: number;
  imageURL: string;
  productURL: string;
  storeName: string;
};

export const MOCK_PRODUCTS: Product[] = [
  // NIKE - MIX OF OFFICIAL AND MARKETPLACE
  {
    id: 'n1',
    name: 'Nike Air Max 270',
    brand: 'Nike',
    type: 'Running',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '11', '41', '42', '43', '44'],
    price: 12995,
    imageURL: 'https://picsum.photos/seed/nike-270/600/600',
    productURL: 'https://www.nike.com/in/t/air-max-270-shoes-V4D79V/AH8050-002',
    storeName: 'Nike Official',
  },
  {
    id: 'n2',
    name: 'Nike Revolution 7',
    brand: 'Nike',
    type: 'Running',
    color: 'Blue',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 3695,
    imageURL: 'https://picsum.photos/seed/nike-rev7/600/600',
    productURL: 'https://www.amazon.in/s?k=Nike+Revolution+7+Mens+Shoes',
    storeName: 'Amazon',
  },
  {
    id: 'n3',
    name: 'Nike Court Vision Low Next Nature',
    brand: 'Nike',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['8', '9', '10', '11', '42', '43', '44'],
    price: 5695,
    imageURL: 'https://picsum.photos/seed/nike-court/600/600',
    productURL: 'https://www.myntra.com/nike-court-vision',
    storeName: 'Myntra',
  },
  {
    id: 'n4',
    name: 'Nike Downshifter 12',
    brand: 'Nike',
    type: 'Sports',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 4295,
    imageURL: 'https://picsum.photos/seed/nike-down/600/600',
    productURL: 'https://www.flipkart.com/search?q=Nike+Downshifter+12',
    storeName: 'Flipkart',
  },

  // ADIDAS
  {
    id: 'a1',
    name: 'Adidas Ultraboost Light',
    brand: 'Adidas',
    type: 'Running',
    color: 'White',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 18999,
    imageURL: 'https://picsum.photos/seed/adidas-ultra/600/600',
    productURL: 'https://www.adidas.co.in/ultraboost-light-shoes/HQ6339.html',
    storeName: 'Adidas India',
  },
  {
    id: 'a2',
    name: 'Adidas Stan Smith Primegreen',
    brand: 'Adidas',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '40', '41', '42'],
    price: 8999,
    imageURL: 'https://picsum.photos/seed/adidas-stan/600/600',
    productURL: 'https://www.amazon.in/s?k=Adidas+Stan+Smith+Mens',
    storeName: 'Amazon',
  },
  {
    id: 'a3',
    name: 'Adidas Duramo Speed',
    brand: 'Adidas',
    type: 'Running',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '11', '41', '42', '43', '44'],
    price: 6599,
    imageURL: 'https://picsum.photos/seed/adidas-duramo/600/600',
    productURL: 'https://www.flipkart.com/search?q=Adidas+Duramo+Speed',
    storeName: 'Flipkart',
  },
  {
    id: 'a4',
    name: 'Adidas Advantage Base',
    brand: 'Adidas',
    type: 'Casual',
    color: 'White',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 4599,
    imageURL: 'https://picsum.photos/seed/adidas-adv/600/600',
    productURL: 'https://www.ajio.com/search/?text=Adidas%20Advantage%20Base',
    storeName: 'Ajio',
  },

  // PUMA
  {
    id: 'p1',
    name: 'Puma Suede Classic XXI',
    brand: 'Puma',
    type: 'Sneakers',
    color: 'Blue',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 6999,
    imageURL: 'https://picsum.photos/seed/puma-suede/600/600',
    productURL: 'https://in.puma.com/in/en/pd/suede-classic-xxi-unisex-sneakers/374915.html',
    storeName: 'Puma Store',
  },
  {
    id: 'p2',
    name: 'Puma Softride Remi',
    brand: 'Puma',
    type: 'Running',
    color: 'Red',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 4999,
    imageURL: 'https://picsum.photos/seed/puma-soft/600/600',
    productURL: 'https://www.amazon.in/s?k=Puma+Softride+Mens',
    storeName: 'Amazon',
  },
  {
    id: 'p3',
    name: 'Puma Smashic Sneakers',
    brand: 'Puma',
    type: 'Sneakers',
    color: 'Black',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 3999,
    imageURL: 'https://picsum.photos/seed/puma-smash/600/600',
    productURL: 'https://www.flipkart.com/search?q=Puma+Smashic',
    storeName: 'Flipkart',
  },

  // SKECHERS
  {
    id: 's1',
    name: 'Skechers GoWalk Arch Fit',
    brand: 'Skechers',
    type: 'Casual',
    color: 'Blue',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 7499,
    imageURL: 'https://picsum.photos/seed/skech-gowalk/600/600',
    productURL: 'https://www.skechers.in/s?q=GoWalk+Arch+Fit',
    storeName: 'Skechers Direct',
  },
  {
    id: 's2',
    name: 'Skechers D-Lites 4.0',
    brand: 'Skechers',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '40', '41', '42'],
    price: 8999,
    imageURL: 'https://picsum.photos/seed/skech-dlites/600/600',
    productURL: 'https://www.myntra.com/skechers-dlites',
    storeName: 'Myntra',
  },

  // LOCAL / BUDGET BRANDS
  {
    id: 'v1',
    name: 'Sparx SM-651 Sports Shoes',
    brand: 'Sparx',
    type: 'Sports',
    color: 'Multi',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 1499,
    imageURL: 'https://picsum.photos/seed/sparx-sports/600/600',
    productURL: 'https://www.amazon.in/s?k=Sparx+Mens+Sports+Shoes',
    storeName: 'Amazon',
  },
  {
    id: 'v2',
    name: 'Campus North Running Shoes',
    brand: 'Campus',
    type: 'Running',
    color: 'Blue',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1899,
    imageURL: 'https://picsum.photos/seed/campus-run/600/600',
    productURL: 'https://www.flipkart.com/search?q=Campus+North+Shoes',
    storeName: 'Flipkart',
  },
  {
    id: 'v3',
    name: 'Red Tape Walking Shoes',
    brand: 'Red Tape',
    type: 'Casual',
    color: 'Grey',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1699,
    imageURL: 'https://picsum.photos/seed/redtape-walk/600/600',
    productURL: 'https://www.myntra.com/red-tape-walking-shoes',
    storeName: 'Myntra',
  },
  {
    id: 'v4',
    name: 'Bata Formal Derby Shoes',
    brand: 'Bata',
    type: 'Formal',
    color: 'Brown',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 2499,
    imageURL: 'https://picsum.photos/seed/bata-formal/600/600',
    productURL: 'https://www.amazon.in/s?k=Bata+Mens+Formal+Shoes',
    storeName: 'Amazon',
  },
  {
    id: 'v5',
    name: 'Mochi Leather Oxfords',
    brand: 'Mochi',
    type: 'Formal',
    color: 'Black',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 3490,
    imageURL: 'https://picsum.photos/seed/mochi-leather/600/600',
    productURL: 'https://www.myntra.com/mochi-formal-shoes',
    storeName: 'Myntra',
  }
];

export const filterProducts = (
  recommendedSize: string,
  brand: string,
  type: string,
  color: string,
  priceRange: string
) => {
  // 1. Filter based on user preferences
  let filtered = MOCK_PRODUCTS.filter((product) => {
    const matchesSize = product.availableSizes.includes(recommendedSize);
    const matchesBrand = brand === 'None' || product.brand.toLowerCase() === brand.toLowerCase();
    const matchesType = type === 'None' || product.type.toLowerCase() === type.toLowerCase();
    const matchesColor = color === 'None' || product.color.toLowerCase() === color.toLowerCase();
    
    let matchesPrice = true;
    if (priceRange !== 'No limit') {
      const price = product.price;
      if (priceRange === 'Under ₹2000') matchesPrice = price < 2000;
      else if (priceRange === '₹2000–₹4000') matchesPrice = price >= 2000 && price <= 4000;
      else if (priceRange === '₹4000–₹7000') matchesPrice = price >= 4000 && price <= 7000;
      else if (priceRange === '₹7000–₹12000') matchesPrice = price >= 7000 && price <= 12000;
      else if (priceRange === '₹12000+') matchesPrice = price > 12000;
    }

    return matchesSize && matchesBrand && matchesType && matchesColor && matchesPrice;
  });

  // 2. Fallback Mechanism: Ensure at least 5 matches
  // If we have fewer than 5 results, we progressively relax constraints starting with Color and Brand
  if (filtered.length < 5) {
    const fallbackResults = MOCK_PRODUCTS.filter((product) => {
      // Must always match size for it to be a valid recommendation
      const matchesSize = product.availableSizes.includes(recommendedSize);
      // Avoid duplicates
      const isNew = !filtered.find(f => f.id === product.id);
      return matchesSize && isNew;
    });

    // Sort fallbacks to prioritize brand or type matches
    fallbackResults.sort((a, b) => {
      const aScore = (brand !== 'None' && a.brand === brand ? 2 : 0) + (type !== 'None' && a.type === type ? 1 : 0);
      const bScore = (brand !== 'None' && b.brand === brand ? 2 : 0) + (type !== 'None' && b.type === type ? 1 : 0);
      return bScore - aScore;
    });

    filtered = [...filtered, ...fallbackResults].slice(0, 8); // Show up to 8 top matches
  }

  // Final check to ensure we have at least 5 items from the catalog if possible
  if (filtered.length < 5) {
      const allForSize = MOCK_PRODUCTS.filter(p => p.availableSizes.includes(recommendedSize));
      filtered = allForSize.slice(0, 5);
  }

  return filtered;
};

import { PlaceHolderImages } from './placeholder-images';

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
  imageHint: string;
};

const getPlaceHolder = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/shoe/600/600';
const getHint = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageHint || 'shoe';

/**
 * Generates a robust search-based link for major marketplaces.
 * Including color and size in the query significantly improves search accuracy.
 */
const constructMarketplaceLink = (store: string, brand: string, name: string, color: string, size: string) => {
  const query = encodeURIComponent(`${brand} ${name} ${color} shoe size ${size}`);
  if (store === 'Amazon') return `https://www.amazon.in/s?k=${query}`;
  if (store === 'Flipkart') return `https://www.flipkart.com/search?q=${query}`;
  if (store === 'Myntra') return `https://www.myntra.com/search?q=${query}`;
  if (store === 'Ajio') return `https://www.ajio.com/search/?text=${query}`;
  return '#';
};

export const MOCK_PRODUCTS: Product[] = [
  // NIKE
  {
    id: 'n1',
    name: 'Air Max 270',
    brand: 'Nike',
    type: 'Running',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '11', '41', '42', '43', '44'],
    price: 12995,
    imageURL: getPlaceHolder('shoe-nike-air'),
    imageHint: getHint('shoe-nike-air'),
    productURL: '', // Generated dynamically
    storeName: 'Amazon',
  },
  {
    id: 'n2',
    name: 'Court Vision Low',
    brand: 'Nike',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 5695,
    imageURL: getPlaceHolder('shoe-nike-vision'),
    imageHint: getHint('shoe-nike-vision'),
    productURL: '', 
    storeName: 'Myntra',
  },
  // ADIDAS
  {
    id: 'a1',
    name: 'Ultraboost Light',
    brand: 'Adidas',
    type: 'Running',
    color: 'White',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 18999,
    imageURL: getPlaceHolder('shoe-adidas-ultra'),
    imageHint: getHint('shoe-adidas-ultra'),
    productURL: '',
    storeName: 'Amazon',
  },
  {
    id: 'a2',
    name: 'Stan Smith Classic',
    brand: 'Adidas',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '40', '41', '42'],
    price: 8999,
    imageURL: getPlaceHolder('shoe-adidas-stan'),
    imageHint: getHint('shoe-adidas-stan'),
    productURL: '',
    storeName: 'Flipkart',
  },
  // PUMA
  {
    id: 'p1',
    name: 'Suede Classic',
    brand: 'Puma',
    type: 'Sneakers',
    color: 'Blue',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 6999,
    imageURL: getPlaceHolder('shoe-puma-classic'),
    imageHint: getHint('shoe-puma-classic'),
    productURL: '',
    storeName: 'Ajio',
  },
  // REEBOK
  {
    id: 'r1',
    name: 'Club C 85',
    brand: 'Reebok',
    type: 'Casual',
    color: 'White',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 7599,
    imageURL: getPlaceHolder('shoe-reebok-club'),
    imageHint: getHint('shoe-reebok-club'),
    productURL: '',
    storeName: 'Myntra',
  },
  // BUDGET BRANDS
  {
    id: 's1',
    name: 'SM-651 Sport',
    brand: 'Sparx',
    type: 'Sports',
    color: 'Blue',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 1499,
    imageURL: getPlaceHolder('shoe-casual-walking'),
    imageHint: getHint('shoe-casual-walking'),
    productURL: '',
    storeName: 'Amazon',
  },
  {
    id: 'b1',
    name: 'Formal Derby',
    brand: 'Bata',
    type: 'Formal',
    color: 'Brown',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 2499,
    imageURL: getPlaceHolder('shoe-formal-brown'),
    imageHint: getHint('shoe-formal-brown'),
    productURL: '',
    storeName: 'Flipkart',
  }
];

export const filterProducts = (
  recommendedSize: string,
  brand: string,
  type: string,
  color: string,
  priceRange: string
) => {
  // Step 1: Filter based on preferences and size availability
  let filtered = MOCK_PRODUCTS.filter((product) => {
    const matchesSize = product.availableSizes.includes(recommendedSize);
    const matchesBrand = brand === 'None' || product.brand.toLowerCase() === brand.toLowerCase();
    const matchesType = type === 'None' || product.type.toLowerCase() === type.toLowerCase();
    const matchesColor = color === 'None' || product.color.toLowerCase() === color.toLowerCase();
    
    let matchesPrice = true;
    if (priceRange !== 'Any Price (₹)') {
      const price = product.price;
      if (priceRange === 'Under ₹2000') matchesPrice = price < 2000;
      else if (priceRange === '₹2000–₹4000') matchesPrice = price >= 2000 && price <= 4000;
      else if (priceRange === '₹4000–₹7000') matchesPrice = price >= 4000 && price <= 7000;
      else if (priceRange === '₹7000–₹12000') matchesPrice = price >= 7000 && price <= 12000;
      else if (priceRange === '₹12000+') matchesPrice = price > 12000;
    }

    return matchesSize && matchesBrand && matchesType && matchesColor && matchesPrice;
  });

  // Step 2: Ensure at least 5 results by relaxing style constraints but KEEPING size constraint
  if (filtered.length < 5) {
    const extra = MOCK_PRODUCTS.filter(p => 
      p.availableSizes.includes(recommendedSize) && 
      !filtered.find(f => f.id === p.id)
    );
    
    extra.sort((a, b) => {
      const aScore = (brand !== 'None' && a.brand === brand ? 5 : 0) + (type !== 'None' && a.type === type ? 2 : 0);
      const bScore = (brand !== 'None' && b.brand === brand ? 5 : 0) + (type !== 'None' && b.type === type ? 2 : 0);
      return bScore - aScore;
    });

    filtered = [...filtered, ...extra].slice(0, 10);
  }

  // Step 3: Dynamically generate the correct marketplace search links with the user's size
  return filtered.map(product => ({
    ...product,
    productURL: constructMarketplaceLink(
      product.storeName,
      product.brand,
      product.name,
      product.color,
      recommendedSize
    )
  }));
};

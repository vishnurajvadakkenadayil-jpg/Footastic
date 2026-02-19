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

export const MOCK_PRODUCTS: Product[] = [
  // NIKE
  {
    id: 'n1',
    name: 'Nike Air Max 270',
    brand: 'Nike',
    type: 'Running',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '11', '41', '42', '43', '44'],
    price: 12995,
    imageURL: getPlaceHolder('shoe-nike-air'),
    imageHint: getHint('shoe-nike-air'),
    productURL: 'https://www.amazon.in/s?k=Nike+Air+Max+270+Mens',
    storeName: 'Amazon',
  },
  {
    id: 'n2',
    name: 'Nike Court Vision Low',
    brand: 'Nike',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['8', '9', '10', '11', '42', '43', '44'],
    price: 5695,
    imageURL: getPlaceHolder('shoe-nike-air'),
    imageHint: 'white nike',
    productURL: 'https://www.myntra.com/nike-court-vision-low',
    storeName: 'Myntra',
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
    imageURL: getPlaceHolder('shoe-adidas-ultra'),
    imageHint: getHint('shoe-adidas-ultra'),
    productURL: 'https://www.adidas.co.in/ultraboost-light-shoes/HQ6339.html',
    storeName: 'Adidas Official',
  },
  {
    id: 'a2',
    name: 'Adidas Stan Smith',
    brand: 'Adidas',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '40', '41', '42'],
    price: 8999,
    imageURL: getPlaceHolder('shoe-adidas-ultra'),
    imageHint: 'adidas sneakers',
    productURL: 'https://www.amazon.in/s?k=Adidas+Stan+Smith+Mens',
    storeName: 'Amazon',
  },
  // PUMA
  {
    id: 'p1',
    name: 'Puma Suede Classic',
    brand: 'Puma',
    type: 'Sneakers',
    color: 'Blue',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 6999,
    imageURL: getPlaceHolder('shoe-puma-sneaker'),
    imageHint: getHint('shoe-puma-sneaker'),
    productURL: 'https://www.flipkart.com/search?q=Puma+Suede+Classic',
    storeName: 'Flipkart',
  },
  // LOCAL / BUDGET BRANDS
  {
    id: 'v1',
    name: 'Sparx SM-651',
    brand: 'Sparx',
    type: 'Sports',
    color: 'Multi',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 1499,
    imageURL: getPlaceHolder('shoe-casual-grey'),
    imageHint: 'sparx shoes',
    productURL: 'https://www.amazon.in/s?k=Sparx+Mens+Sports+Shoes',
    storeName: 'Amazon',
  },
  {
    id: 'v2',
    name: 'Bata Formal Derby',
    brand: 'Bata',
    type: 'Formal',
    color: 'Brown',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 2499,
    imageURL: getPlaceHolder('shoe-formal-brown'),
    imageHint: getHint('shoe-formal-brown'),
    productURL: 'https://www.amazon.in/s?k=Bata+Mens+Formal+Shoes',
    storeName: 'Amazon',
  },
  {
    id: 'v3',
    name: 'Campus North Running',
    brand: 'Campus',
    type: 'Running',
    color: 'Blue',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1899,
    imageURL: getPlaceHolder('shoe-casual-grey'),
    imageHint: 'campus running',
    productURL: 'https://www.flipkart.com/search?q=Campus+North+Shoes',
    storeName: 'Flipkart',
  },
  {
    id: 'v4',
    name: 'Red Tape Walking Shoes',
    brand: 'Red Tape',
    type: 'Casual',
    color: 'Grey',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1699,
    imageURL: getPlaceHolder('shoe-casual-grey'),
    imageHint: getHint('shoe-casual-grey'),
    productURL: 'https://www.myntra.com/red-tape-walking-shoes',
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

  // Guarantee at least 5 results
  if (filtered.length < 5) {
    const fallbackResults = MOCK_PRODUCTS.filter((p) => {
      const isNew = !filtered.some(f => f.id === p.id);
      const matchesSize = p.availableSizes.includes(recommendedSize);
      return isNew && matchesSize;
    });

    // Sort to prioritize Brand, then Type
    fallbackResults.sort((a, b) => {
      const aScore = (brand !== 'None' && a.brand === brand ? 5 : 0) + (type !== 'None' && a.type === type ? 2 : 0);
      const bScore = (brand !== 'None' && b.brand === brand ? 5 : 0) + (type !== 'None' && b.type === type ? 2 : 0);
      return bScore - aScore;
    });

    filtered = [...filtered, ...fallbackResults].slice(0, 8);
  }

  // Final emergency fallback if still under 5 (unlikely with this dataset)
  if (filtered.length < 5) {
    filtered = MOCK_PRODUCTS.filter(p => p.availableSizes.includes(recommendedSize)).slice(0, 5);
  }

  return filtered;
};

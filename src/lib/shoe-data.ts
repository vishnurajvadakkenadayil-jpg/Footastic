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

// Utility to generate reliable search links
const getMarketplaceLink = (store: 'Amazon' | 'Flipkart' | 'Myntra', brand: string, name: string) => {
  const query = encodeURIComponent(`${brand} ${name}`);
  if (store === 'Amazon') return `https://www.amazon.in/s?k=${query}`;
  if (store === 'Flipkart') return `https://www.flipkart.com/search?q=${query}`;
  if (store === 'Myntra') return `https://www.myntra.com/${brand.toLowerCase()}-${name.toLowerCase().replace(/\s+/g, '-')}`;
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
    imageHint: 'nike air max black',
    productURL: getMarketplaceLink('Amazon', 'Nike', 'Air Max 270'),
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
    imageURL: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600&h=600',
    imageHint: 'white nike sneakers',
    productURL: getMarketplaceLink('Myntra', 'Nike', 'Court Vision Low'),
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
    imageHint: 'adidas ultraboost white',
    productURL: getMarketplaceLink('Amazon', 'Adidas', 'Ultraboost Light'),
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
    imageURL: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600&h=600',
    imageHint: 'adidas stan smith',
    productURL: getMarketplaceLink('Flipkart', 'Adidas', 'Stan Smith'),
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
    imageURL: getPlaceHolder('shoe-puma-sneaker'),
    imageHint: 'blue puma suede',
    productURL: getMarketplaceLink('Amazon', 'Puma', 'Suede Classic'),
    storeName: 'Amazon',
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
    imageURL: 'https://images.unsplash.com/photo-1512374382149-4332c6c021f1?auto=format&fit=crop&q=80&w=600&h=600',
    imageHint: 'reebok club c',
    productURL: getMarketplaceLink('Myntra', 'Reebok', 'Club C 85'),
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
    imageURL: getPlaceHolder('shoe-casual-grey'),
    imageHint: 'blue sports shoe',
    productURL: getMarketplaceLink('Amazon', 'Sparx', 'SM-651'),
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
    imageHint: 'brown leather derby',
    productURL: getMarketplaceLink('Flipkart', 'Bata', 'Formal Derby'),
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

  // Ensure at least 5 results by relaxing constraints (starting with size which is critical)
  if (filtered.length < 5) {
    const extra = MOCK_PRODUCTS.filter(p => 
      p.availableSizes.includes(recommendedSize) && 
      !filtered.find(f => f.id === p.id)
    );
    
    // Prioritize Brand and Type in the extra results
    extra.sort((a, b) => {
      const aScore = (brand !== 'None' && a.brand === brand ? 5 : 0) + (type !== 'None' && a.type === type ? 2 : 0);
      const bScore = (brand !== 'None' && b.brand === brand ? 5 : 0) + (type !== 'None' && b.type === type ? 2 : 0);
      return bScore - aScore;
    });

    filtered = [...filtered, ...extra].slice(0, 8);
  }

  return filtered;
};

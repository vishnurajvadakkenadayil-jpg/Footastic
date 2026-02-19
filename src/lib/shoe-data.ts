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
  {
    id: '1',
    name: 'Air Max 270',
    brand: 'Nike',
    type: 'Running',
    color: 'Black',
    availableSizes: ['8', '9', '10', '11', '42', '43', '44'],
    price: 12995,
    imageURL: 'https://picsum.photos/seed/nike1/400/400',
    productURL: 'https://nike.com',
    storeName: 'Nike Official',
  },
  {
    id: '2',
    name: 'Ultraboost 22',
    brand: 'Adidas',
    type: 'Running',
    color: 'White',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 17999,
    imageURL: 'https://picsum.photos/seed/adi1/400/400',
    productURL: 'https://adidas.com',
    storeName: 'Adidas India',
  },
  {
    id: '3',
    name: 'Classic Suede',
    brand: 'Puma',
    type: 'Sneakers',
    color: 'Blue',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 5999,
    imageURL: 'https://picsum.photos/seed/puma1/400/400',
    productURL: 'https://puma.com',
    storeName: 'Puma Store',
  },
  {
    id: '4',
    name: 'GoWalk Arch Fit',
    brand: 'Skechers',
    type: 'Casual',
    color: 'Multi',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 6499,
    imageURL: 'https://picsum.photos/seed/skech1/400/400',
    productURL: 'https://skechers.com',
    storeName: 'Skechers Direct',
  },
  {
    id: '5',
    name: 'Stan Smith',
    brand: 'Adidas',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '40', '41', '42'],
    price: 8999,
    imageURL: 'https://picsum.photos/seed/adi2/400/400',
    productURL: 'https://adidas.com',
    storeName: 'Myntra',
  },
  {
    id: '6',
    name: 'Oxford Elegant',
    brand: 'None',
    type: 'Formal',
    color: 'Black',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 3499,
    imageURL: 'https://picsum.photos/seed/shoe6/400/400',
    productURL: 'https://amazon.in',
    storeName: 'Amazon',
  },
  {
    id: '7',
    name: 'Trail Blazer',
    brand: 'Puma',
    type: 'Sports',
    color: 'Red',
    availableSizes: ['9', '10', '11', '43', '44', '45'],
    price: 4200,
    imageURL: 'https://picsum.photos/seed/puma2/400/400',
    productURL: 'https://puma.com',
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
  return MOCK_PRODUCTS.filter((product) => {
    // Basic filtering logic
    const matchesSize = product.availableSizes.includes(recommendedSize);
    const matchesBrand = brand === 'None' || product.brand === brand;
    const matchesType = type === 'None' || product.type === type;
    const matchesColor = color === 'None' || product.color === color;
    
    // Price range logic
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
};

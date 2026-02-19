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
  // NIKE
  {
    id: 'n1',
    name: 'Air Max 270',
    brand: 'Nike',
    type: 'Running',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '11', '41', '42', '43', '44'],
    price: 12995,
    imageURL: 'https://picsum.photos/seed/nike1/400/400',
    productURL: 'https://www.nike.com/in/t/air-max-270-shoes-V4D79V/AH8050-002',
    storeName: 'Nike Official',
  },
  {
    id: 'n2',
    name: 'Nike Revolution 6',
    brand: 'Nike',
    type: 'Running',
    color: 'Blue',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 3695,
    imageURL: 'https://picsum.photos/seed/nike2/400/400',
    productURL: 'https://www.amazon.in/Nike-Revolution-Next-Nature-Running/dp/B09D8N8P4Z',
    storeName: 'Amazon',
  },
  {
    id: 'n3',
    name: 'Nike Court Vision Low',
    brand: 'Nike',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['8', '9', '10', '11', '42', '43', '44'],
    price: 5695,
    imageURL: 'https://picsum.photos/seed/nike3/400/400',
    productURL: 'https://www.flipkart.com/nike-court-vision-low-sneakers-men/p/itm6d860e7e17c64',
    storeName: 'Flipkart',
  },
  {
    id: 'n4',
    name: 'Nike Air Zoom Pegasus 39',
    brand: 'Nike',
    type: 'Sports',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 10495,
    imageURL: 'https://picsum.photos/seed/nike4/400/400',
    productURL: 'https://www.myntra.com/shoes/nike/nike-men-black-air-zoom-pegasus-39-running-shoes/18247348/buy',
    storeName: 'Myntra',
  },

  // ADIDAS
  {
    id: 'a1',
    name: 'Ultraboost 22',
    brand: 'Adidas',
    type: 'Running',
    color: 'White',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 17999,
    imageURL: 'https://picsum.photos/seed/adi1/400/400',
    productURL: 'https://www.adidas.co.in/ultraboost-22-shoes/GZ0127.html',
    storeName: 'Adidas India',
  },
  {
    id: 'a2',
    name: 'Adidas Stan Smith',
    brand: 'Adidas',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '40', '41', '42'],
    price: 8999,
    imageURL: 'https://picsum.photos/seed/adi2/400/400',
    productURL: 'https://www.amazon.in/Adidas-Originals-Smith-Leather-Sneaker/dp/B00LNO26MC',
    storeName: 'Amazon',
  },
  {
    id: 'a3',
    name: 'Adidas Duramo 10',
    brand: 'Adidas',
    type: 'Running',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '11', '41', '42', '43', '44'],
    price: 5499,
    imageURL: 'https://picsum.photos/seed/adi3/400/400',
    productURL: 'https://www.flipkart.com/adidas-duramo-10-running-shoes-men/p/itm5e4f4e7e17c64',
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
    imageURL: 'https://picsum.photos/seed/adi4/400/400',
    productURL: 'https://www.myntra.com/shoes/adidas/adidas-men-white-advantage-base-sneakers/1234567/buy',
    storeName: 'Myntra',
  },

  // PUMA
  {
    id: 'p1',
    name: 'Classic Suede',
    brand: 'Puma',
    type: 'Sneakers',
    color: 'Blue',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 5999,
    imageURL: 'https://picsum.photos/seed/puma1/400/400',
    productURL: 'https://in.puma.com/in/en/pd/suede-classic-xxi-unisex-sneakers/374915.html',
    storeName: 'Puma Store',
  },
  {
    id: 'p2',
    name: 'Puma Comet 2 Alt',
    brand: 'Puma',
    type: 'Running',
    color: 'Red',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 4200,
    imageURL: 'https://picsum.photos/seed/puma2/400/400',
    productURL: 'https://www.amazon.in/Puma-Comet-Alt-Beta-Running/dp/B08L7V5V5V',
    storeName: 'Amazon',
  },
  {
    id: 'p3',
    name: 'Puma Smash v2',
    brand: 'Puma',
    type: 'Sneakers',
    color: 'Black',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 3499,
    imageURL: 'https://picsum.photos/seed/puma3/400/400',
    productURL: 'https://www.flipkart.com/puma-smash-v2-sneakers-men/p/itm6d860e7e17c64',
    storeName: 'Flipkart',
  },
  {
    id: 'p4',
    name: 'Puma Wired Run',
    brand: 'Puma',
    type: 'Sports',
    color: 'Blue',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 2999,
    imageURL: 'https://picsum.photos/seed/puma4/400/400',
    productURL: 'https://www.myntra.com/shoes/puma/puma-men-blue-wired-run-shoes/111111/buy',
    storeName: 'Myntra',
  },

  // SKECHERS
  {
    id: 's1',
    name: 'GoWalk Arch Fit',
    brand: 'Skechers',
    type: 'Casual',
    color: 'Multi',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 6499,
    imageURL: 'https://picsum.photos/seed/skech1/400/400',
    productURL: 'https://www.skechers.in/gowalk-arch-fit---iconic/216118-NVY.html',
    storeName: 'Skechers Direct',
  },
  {
    id: 's2',
    name: 'Skechers D-Lites',
    brand: 'Skechers',
    type: 'Sneakers',
    color: 'White',
    availableSizes: ['6', '7', '8', '9', '40', '41', '42'],
    price: 7999,
    imageURL: 'https://picsum.photos/seed/skech2/400/400',
    productURL: 'https://www.amazon.in/Skechers-Lites-Biggest-Fan-Sneaker/dp/B00L2L4F5E',
    storeName: 'Amazon',
  },
  {
    id: 's3',
    name: 'Skechers Flex Appeal',
    brand: 'Skechers',
    type: 'Running',
    color: 'Grey',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 5299,
    imageURL: 'https://picsum.photos/seed/skech3/400/400',
    productURL: 'https://www.flipkart.com/skechers-flex-appeal-running-shoes-men/p/itm5e4f4e7e17c64',
    storeName: 'Flipkart',
  },

  // FORMAL / OTHER
  {
    id: 'f1',
    name: 'Oxford Elegant Leather',
    brand: 'None',
    type: 'Formal',
    color: 'Black',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 3499,
    imageURL: 'https://picsum.photos/seed/shoe6/400/400',
    productURL: 'https://www.amazon.in/Mens-Formal-Shoes/b?ie=UTF8&node=1983578031',
    storeName: 'Amazon',
  },
  {
    id: 'f2',
    name: 'Bata Formal Derby',
    brand: 'None',
    type: 'Formal',
    color: 'Brown',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1999,
    imageURL: 'https://picsum.photos/seed/bata1/400/400',
    productURL: 'https://www.flipkart.com/bata-derby-shoes-men/p/itm6d860e7e17c64',
    storeName: 'Flipkart',
  },
  {
    id: 'f3',
    name: 'Red Tape Classic Loafers',
    brand: 'None',
    type: 'Casual',
    color: 'Blue',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 1599,
    imageURL: 'https://picsum.photos/seed/redtape1/400/400',
    productURL: 'https://www.myntra.com/shoes/red-tape/red-tape-men-blue-loafers/222222/buy',
    storeName: 'Myntra',
  },
  {
    id: 'f4',
    name: 'Sparx Sports Pro',
    brand: 'None',
    type: 'Sports',
    color: 'Multi',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 1299,
    imageURL: 'https://picsum.photos/seed/sparx1/400/400',
    productURL: 'https://www.amazon.in/Sparx-Running-Shoes-Mens/s?k=sparx+running+shoes+for+men',
    storeName: 'Amazon',
  },
  {
    id: 'f5',
    name: 'Campus North Running',
    brand: 'None',
    type: 'Running',
    color: 'Blue',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1499,
    imageURL: 'https://picsum.photos/seed/campus1/400/400',
    productURL: 'https://www.flipkart.com/campus-north-running-shoes-men/p/itm5e4f4e7e17c64',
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
  // 1. Initial filtered list based on strict criteria
  let filtered = MOCK_PRODUCTS.filter((product) => {
    const matchesSize = product.availableSizes.includes(recommendedSize);
    const matchesBrand = brand === 'None' || product.brand === brand;
    const matchesType = type === 'None' || product.type === type;
    const matchesColor = color === 'None' || product.color === color;
    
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

  // 2. If we have fewer than 5 results, relax constraints to ensure at least 5 matches
  if (filtered.length < 5) {
    const additionalResults = MOCK_PRODUCTS.filter((product) => {
      // Must always match size for it to be a valid recommendation
      const matchesSize = product.availableSizes.includes(recommendedSize);
      // Avoid duplicates
      const isNew = !filtered.find(f => f.id === product.id);
      
      return matchesSize && isNew;
    });

    // Add just enough to reach 5, or as many as possible
    filtered = [...filtered, ...additionalResults].slice(0, Math.max(5, filtered.length));
  }

  return filtered;
};

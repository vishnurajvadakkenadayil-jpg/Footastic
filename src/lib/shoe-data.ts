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
    imageURL: 'https://picsum.photos/seed/shoe-nike-270/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-nike-rev/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-nike-court/400/400',
    productURL: 'https://www.flipkart.com/nike-court-vision-low-sneakers-men/p/itm6d860e7e17c64',
    storeName: 'Flipkart',
  },
  {
    id: 'n4',
    name: 'Nike Air Zoom Pegasus',
    brand: 'Nike',
    type: 'Sports',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 10495,
    imageURL: 'https://picsum.photos/seed/shoe-nike-peg/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-adidas-ultra/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-adidas-stan/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-adidas-duramo/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-adidas-adv/400/400',
    productURL: 'https://www.ajio.com/adidas-men-advantage-base-low-top-lace-up-sneakers/p/460831633_white',
    storeName: 'Ajio',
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
    imageURL: 'https://picsum.photos/seed/shoe-puma-suede/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-puma-comet/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-puma-smash/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-puma-wired/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-skech-gowalk/400/400',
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
    imageURL: 'https://picsum.photos/seed/shoe-skech-dlites/400/400',
    productURL: 'https://www.amazon.in/Skechers-Lites-Biggest-Fan-Sneaker/dp/B00L2L4F5E',
    storeName: 'Amazon',
  },

  // RETAILER SPECIFIC / VARIOUS BRANDS
  {
    id: 'v1',
    name: 'Red Tape Walking Shoes',
    brand: 'Red Tape',
    type: 'Running',
    color: 'Black',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1499,
    imageURL: 'https://picsum.photos/seed/shoe-redtape-walk/400/400',
    productURL: 'https://www.myntra.com/shoes/red-tape/red-tape-men-black-walking-shoes/123456/buy',
    storeName: 'Myntra',
  },
  {
    id: 'v2',
    name: 'Sparx Sports Pro',
    brand: 'Sparx',
    type: 'Sports',
    color: 'Multi',
    availableSizes: ['6', '7', '8', '9', '10', '40', '41', '42', '43'],
    price: 1299,
    imageURL: 'https://picsum.photos/seed/shoe-sparx-pro/400/400',
    productURL: 'https://www.amazon.in/Sparx-Running-Shoes-Mens/s?k=sparx+running+shoes+for+men',
    storeName: 'Amazon',
  },
  {
    id: 'v3',
    name: 'Campus North Running',
    brand: 'Campus',
    type: 'Running',
    color: 'Blue',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1199,
    imageURL: 'https://picsum.photos/seed/shoe-campus-north/400/400',
    productURL: 'https://www.flipkart.com/campus-north-running-shoes-men/p/itm5e4f4e7e17c64',
    storeName: 'Flipkart',
  },
  {
    id: 'v4',
    name: 'Bata Formal Derby',
    brand: 'Bata',
    type: 'Formal',
    color: 'Brown',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 1899,
    imageURL: 'https://picsum.photos/seed/shoe-bata-formal/400/400',
    productURL: 'https://www.amazon.in/Bata-Mens-Formal-Shoes/b?node=1983578031',
    storeName: 'Amazon',
  },
  {
    id: 'v5',
    name: 'Reebok Stratos',
    brand: 'Reebok',
    type: 'Running',
    color: 'Black',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 2499,
    imageURL: 'https://picsum.photos/seed/shoe-reebok-stratos/400/400',
    productURL: 'https://www.ajio.com/reebok-men-stratos-running-shoes/p/460712345',
    storeName: 'Ajio',
  },
  {
    id: 'v6',
    name: 'Asics Gel-Contend',
    brand: 'Asics',
    type: 'Running',
    color: 'Blue',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 4999,
    imageURL: 'https://picsum.photos/seed/shoe-asics-gel/400/400',
    productURL: 'https://www.tatacliq.com/asics-men-blue-running-shoes/p-mp000000012345',
    storeName: 'Tata CLiQ',
  },
  {
    id: 'v7',
    name: 'Woodland Casual Boots',
    brand: 'Woodland',
    type: 'Casual',
    color: 'Brown',
    availableSizes: ['7', '8', '9', '10', '41', '42', '43'],
    price: 3995,
    imageURL: 'https://picsum.photos/seed/shoe-woodland-boot/400/400',
    productURL: 'https://www.myntra.com/woodland-shoes',
    storeName: 'Myntra',
  },
  {
    id: 'v8',
    name: 'New Balance 574',
    brand: 'New Balance',
    type: 'Sneakers',
    color: 'Grey',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 7999,
    imageURL: 'https://picsum.photos/seed/shoe-nb-574/400/400',
    productURL: 'https://www.ajio.com/new-balance-men-574-lace-up-sneakers/p/460567890',
    storeName: 'Ajio',
  },
  {
    id: 'v9',
    name: 'Lotto Sports Fit',
    brand: 'Lotto',
    type: 'Sports',
    color: 'Red',
    availableSizes: ['7', '8', '9', '41', '42'],
    price: 1599,
    imageURL: 'https://picsum.photos/seed/shoe-lotto-sports/400/400',
    productURL: 'https://www.flipkart.com/lotto-shoes',
    storeName: 'Flipkart',
  },
  {
    id: 'v10',
    name: 'Mochi Leather Oxfords',
    brand: 'Mochi',
    type: 'Formal',
    color: 'Black',
    availableSizes: ['8', '9', '10', '42', '43'],
    price: 2990,
    imageURL: 'https://picsum.photos/seed/shoe-mochi-formal/400/400',
    productURL: 'https://www.amazon.in/Mochi-Mens-Formal-Shoes/b?node=1983578031',
    storeName: 'Amazon',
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

  // 2. Fallback Mechanism: Ensure at least 5 matches
  // If we have fewer than 5 results, we progressively relax constraints
  if (filtered.length < 5) {
    const additionalResults = MOCK_PRODUCTS.filter((product) => {
      // Must always match size for it to be a valid recommendation
      const matchesSize = product.availableSizes.includes(recommendedSize);
      // Avoid duplicates already in the list
      const isNew = !filtered.find(f => f.id === product.id);
      
      // Check if it matches at least one of the preferences or is a high-quality match
      const partiallyMatches = 
        (brand !== 'None' && product.brand === brand) || 
        (type !== 'None' && product.type === type);

      return matchesSize && isNew;
    });

    // Sort additional results to prioritize "partial matches" first
    additionalResults.sort((a, b) => {
      const aMatches = (brand !== 'None' && a.brand === brand ? 1 : 0) + (type !== 'None' && a.type === type ? 1 : 0);
      const bMatches = (brand !== 'None' && b.brand === brand ? 1 : 0) + (type !== 'None' && b.type === type ? 1 : 0);
      return bMatches - aMatches;
    });

    // Add just enough to reach at least 5
    filtered = [...filtered, ...additionalResults].slice(0, Math.max(5, filtered.length));
  }

  return filtered;
};
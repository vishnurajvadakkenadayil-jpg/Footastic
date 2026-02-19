# **App Name**: Footastic

## Core Features:

- Webcam Foot Scan: Capture foot image using the browser camera API, with instructions for proper positioning and calibration using a standard A4 sheet or card.
- Image Upload: Allow users to upload an image of their feet for measurement, ensuring proper guidelines for image clarity and calibration.
- Computer Vision Analysis: Analyze the foot image to detect and measure foot length and width, convert measurements to UK, US, and EU shoe sizes, and save data to Firestore.
- AI Recommendation Engine: Generative AI tool that, after considering shoe measurements, provides product recommendations based on user-selected brand, shoe type, color, and price range.
- Preference Collection: Collect and store user preferences (brand, shoe type, color, price range) to refine shoe recommendations and personalize the shopping experience using Firestore.
- Product Display: Display a list of matching shoes with images, name, brand, price, and store information. Allow users to click on a product to view it on the retailer's website.
- Firestore Product Integration: Store and retrieve product information (name, brand, type, color, availableSizes, price, imageURL, productURL, storeName) in the Firestore collection.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5), reminiscent of denim and the footwear industry.
- Background color: Light indigo (#E8EAF6), a muted backdrop that keeps the interface clean and calm.
- Accent color: Purple (#7E57C2), a color analogous to indigo and more visually interesting for focus elements like buttons.
- Body font: 'PT Sans', sans-serif, for its clean and modern readability.
- Headline font: 'Space Grotesk', sans-serif, for a precise, fashionable feel.
- Use outline-style icons to represent brands, shoe types, and other filters for a modern and clean look.
- Maintain a mobile-first, responsive design with clear card-based layouts for product listings and preference selection.
- Incorporate smooth transitions and loading animations to enhance user experience during foot scanning and product filtering.
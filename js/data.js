/**
 * Brew & Bean Café — Core Business & Menu Data
 * Premium Specialty Coffee & Café, Lake View Road, Chennai
 */

const CAFE_DATA = {
  brand: {
    name: "Brew & Bean",
    tagline: "Slow Mornings. Bold Coffee. Good Company.",
    locationName: "Lake View Road, Chennai",
    fullAddress: "24, Lake View Road, Chennai, Tamil Nadu 600034, India",
    landmark: "Overlooking the tranquil Lake View promenade, 5 mins from Nungambakkam",
    phone: "+91 98765 43210",
    email: "hello@brewandbean.in",
    rating: "4.9",
    reviewCount: "520+",
    hours: {
      weekday: "Monday – Friday: 8:00 AM – 10:00 PM",
      weekend: "Saturday – Sunday: 8:00 AM – 11:30 PM",
      kitchenCloses: "Kitchen closes 45 minutes prior to closing time."
    }
  },

  menuCategories: [
    { id: "all", label: "All Items" },
    { id: "coffee", label: "Coffee" },
    { id: "breakfast", label: "Breakfast" },
    { id: "brunch", label: "Brunch" },
    { id: "bakes", label: "Bakes" },
    { id: "cold_brews", label: "Cold Brews" }
  ],

  featuredMenu: [
    {
      id: "flat-white",
      name: "Signature Flat White",
      category: "coffee",
      price: 220,
      description: "Double shot of single-estate Chikmagalur espresso with silky, velvety steamed microfoam.",
      image: "assets/images/menu_flat_white.jpg",
      badge: "Signature",
      isVeg: true,
      calories: "140 kcal",
      prepTime: "4 mins",
      notes: "Single-origin Arabica • Notes of dark chocolate & hazelnut"
    },
    {
      id: "spanish-latte",
      name: "Spanish Latte",
      category: "coffee",
      price: 240,
      description: "Espresso gently layered with sweetened condensed milk and chilled farm-fresh whole milk over ice.",
      image: "assets/images/menu_spanish_latte.jpg",
      badge: "Popular",
      isVeg: true,
      calories: "210 kcal",
      prepTime: "4 mins",
      notes: "Rich, creamy sweetness balanced by bold roast"
    },
    {
      id: "honey-cinnamon-latte",
      name: "Honey Cinnamon Latte",
      category: "coffee",
      price: 260,
      description: "House espresso, warm textured milk, wild organic forest honey, and freshly dusted Ceylon cinnamon.",
      image: "assets/images/menu_cinnamon_latte.jpg",
      badge: "Seasonal",
      isVeg: true,
      calories: "190 kcal",
      prepTime: "5 mins",
      notes: "Comforting spice notes with floral honey finish"
    },
    {
      id: "avocado-toast",
      name: "Avocado Sourdough Toast",
      category: "breakfast",
      price: 420,
      description: "Smashed Hass avocado, slow-fermented artisanal sourdough, Aleppo chilli flakes, micro-greens, and a soft poached farm egg.",
      image: "assets/images/menu_avocado_toast.jpg",
      badge: "Chef's Pick",
      isVeg: false,
      isEgg: true,
      calories: "340 kcal",
      prepTime: "10 mins",
      notes: "24-hr fermented organic sourdough • Extra virgin olive oil"
    },
    {
      id: "pancake-stack",
      name: "Classic Pancake Stack",
      category: "brunch",
      price: 390,
      description: "Fluffy golden buttermilk pancakes, seasonal blueberries and strawberries, churned French butter pat, and 100% pure maple syrup.",
      image: "assets/images/menu_pancakes.jpg",
      badge: "Must Try",
      isVeg: true,
      calories: "450 kcal",
      prepTime: "12 mins",
      notes: "Whipped mascarpone cream served on the side"
    },
    {
      id: "butter-croissant",
      name: "Butter Croissant",
      category: "bakes",
      price: 180,
      description: "Flaky French-style butter croissant layered with 84% butterfat, baked fresh in small batches throughout the morning.",
      image: "assets/images/menu_croissant.jpg",
      badge: "Fresh Daily",
      isVeg: true,
      calories: "260 kcal",
      prepTime: "2 mins",
      notes: "Best paired with our Cortado or Filter Coffee Roast"
    },
    {
      id: "truffle-eggs",
      name: "Truffle Scrambled Brioche",
      category: "breakfast",
      price: 380,
      description: "Soft custard-style scrambled pasture eggs, black summer truffle oil, chives, and parmesan shavings on toasted brioche.",
      image: "assets/images/menu_truffle_eggs.jpg",
      badge: "Gourmet",
      isVeg: false,
      isEgg: true,
      calories: "410 kcal",
      prepTime: "8 mins",
      notes: "Made with free-range organic eggs and truffle emulsion"
    },
    {
      id: "nitro-cold-brew",
      name: "Nitro Cold Brew Float",
      category: "cold_brews",
      price: 280,
      description: "18-hour cold-steeped Yercaud beans infused with nitrogen for a creamy Guinness-like cascade, topped with Madagascar vanilla gelato.",
      image: "assets/images/menu_cold_brew.jpg",
      badge: "House Brew",
      isVeg: true,
      calories: "160 kcal",
      prepTime: "3 mins",
      notes: "Ultra-smooth, zero bitterness, naturally sweet finish"
    }
  ],

  bestsellers: [
    {
      id: "best-1",
      name: "The Brew & Bean Latte",
      tagline: "Our Signature Masterpiece",
      price: 250,
      description: "Double-shot espresso layered with artisanal hazelnut praline cream, steamed microfoam, and dusted with Ecuadorian raw cocoa.",
      image: "assets/images/bestseller_latte.jpg",
      badge: "№ 1 Best Seller",
      rating: "4.9 ★ (1,400+ sold)"
    },
    {
      id: "best-2",
      name: "Caramel Sea Salt Brownie",
      tagline: "Warm, Molten & Decadent",
      price: 210,
      description: "Rich dark Belgian chocolate fudge brownie with a molten salted butter caramel swirl and crunchy Maldon sea salt flakes.",
      image: "assets/images/bestseller_brownie.jpg",
      badge: "Crowd Favorite",
      rating: "5.0 ★ (980+ sold)"
    },
    {
      id: "best-3",
      name: "Truffle Mushroom Toast",
      tagline: "Savory Perfection",
      price: 440,
      description: "Sautéed wild button and shiitake mushrooms in garlic-thyme butter on toasted country sourdough with velvety truffle aioli.",
      image: "assets/images/bestseller_mushrooms.jpg",
      badge: "Chef's Special",
      rating: "4.9 ★ (820+ sold)"
    }
  ],

  fullMenuCategories: [
    {
      title: "Espresso & Hot Coffee",
      description: "Extracted from 100% single-estate Arabica beans roasted in micro-batches.",
      items: [
        { name: "Espresso (Single / Double)", desc: "Bright acidity, rich crema, notes of citrus and dark cocoa", price: "₹160 / ₹190" },
        { name: "Cortado", desc: "Equal parts espresso and warm silky milk in a 4oz Gibraltar glass", price: "₹200" },
        { name: "Signature Flat White", desc: "Double espresso with textured microfoam", price: "₹220" },
        { name: "Cappuccino Italiano", desc: "Classic third-wave proportion with thick velvety foam", price: "₹220" },
        { name: "Spanish Latte", desc: "Espresso, sweetened condensed milk, warm or chilled milk", price: "₹240" },
        { name: "Honey Cinnamon Latte", desc: "Wild forest honey, house espresso, Ceylon cinnamon", price: "₹260" },
        { name: "Mocha Valrhona", desc: "Single-origin espresso with melted 70% French Valrhona chocolate", price: "₹270" }
      ]
    },
    {
      title: "Manual Brews & Cold Bar",
      description: "Slow-crafted coffee techniques highlighting delicate origin notes.",
      items: [
        { name: "Pour Over (V60 / Chemex)", desc: "Single-origin Chikmagalur light roast with floral and berry notes", price: "₹250" },
        { name: "Aeropress Reserve", desc: "Full-bodied immersion extraction with clean finish", price: "₹240" },
        { name: "18-Hour Classic Cold Brew", desc: "Slow steeped in ambient cold water for ultra-low acidity", price: "₹220" },
        { name: "Nitro Cold Brew", desc: "Nitrogen-infused draft pour with creamy head", price: "₹260" },
        { name: "Tonic Espresso", desc: "Fever-Tree tonic water, espresso float, fresh orange peel", price: "₹260" },
        { name: "Iced Caramel Macchiato", desc: "Chilled milk, vanilla syrup, espresso, caramel drizzle", price: "₹250" }
      ]
    },
    {
      title: "Artisanal Toasts & Brunch",
      description: "Served on slow-fermented organic sourdough and house-baked brioche.",
      items: [
        { name: "Avocado Sourdough Toast", desc: "Smashed avocado, poached egg, chilli flakes, micro-greens", price: "₹420" },
        { name: "Truffle Mushroom Brioche", desc: "Wild sautéed mushrooms, thyme, truffle aioli, parmesan", price: "₹440" },
        { name: "Burrata & Heirloom Tomatoes", desc: "Creamy artisanal burrata, balsamic glaze, basil pesto toast", price: "₹480" },
        { name: "Classic Shakshuka", desc: "Two poached eggs in spiced tomato-bell pepper ragout with warm pita", price: "₹390" },
        { name: "Smoked Salmon & Cream Cheese Bagel", desc: "Toasted everything bagel, dill cream cheese, capers, cured salmon", price: "₹520" },
        { name: "Classic Pancake Stack", desc: "Buttermilk pancakes, maple syrup, berries, whipped butter", price: "₹390" }
      ]
    },
    {
      title: "Bakes & Sweet Endings",
      description: "Handcrafted fresh every morning by our pastry team.",
      items: [
        { name: "Butter Croissant", desc: "Flaky 84% butter French laminated pastry", price: "₹180" },
        { name: "Pain au Chocolat", desc: "Laminated butter pastry with two bars of dark Belgian chocolate", price: "₹210" },
        { name: "Almond Frangipane Croissant", desc: "Twice-baked with almond cream filling and toasted sliced almonds", price: "₹240" },
        { name: "Caramel Sea Salt Brownie", desc: "Warm molten dark chocolate fudge with Maldon salt", price: "₹210" },
        { name: "Basque Burnt Cheesecake", desc: "Caramelized exterior with a gooey, creamy center", price: "₹280" },
        { name: "Cardamom Cinnamon Bun", desc: "Swedish-style knotted sweet yeast dough with spiced glaze", price: "₹190" }
      ]
    }
  ],

  gallery: [
    {
      id: "gal-1",
      image: "assets/images/gallery_1.jpg",
      title: "V60 Precision Pour-Over",
      category: "Craft",
      desc: "Slow blooming with 93°C mountain spring water."
    },
    {
      id: "gal-2",
      image: "assets/images/gallery_2.jpg",
      title: "Morning Sunlit Nook",
      category: "Spaces",
      desc: "Quiet morning corners designed for reading and thoughtful work."
    },
    {
      id: "gal-3",
      image: "assets/images/gallery_3.jpg",
      title: "Single-Estate Arabica Roast",
      category: "Origin",
      desc: "Ethically sourced green beans roasted in small weekly batches."
    },
    {
      id: "gal-4",
      image: "assets/images/gallery_4.jpg",
      title: "Brunch & Warm Pastries",
      category: "Plates",
      desc: "Fresh morning tables filled with coffee and bakery delights."
    },
    {
      id: "gal-5",
      image: "assets/images/gallery_5.jpg",
      title: "The Community Lounge",
      category: "Atmosphere",
      desc: "A relaxed, welcoming ambience for slow conversations."
    },
    {
      id: "gal-6",
      image: "assets/images/gallery_6.jpg",
      title: "Lake View Road Facade",
      category: "Spaces",
      desc: "Our cozy storefront overlooking the verdant Lake View promenade."
    },
    {
      id: "gal-7",
      image: "assets/images/gallery_7.jpg",
      title: "Velvety Rosetta Pour",
      category: "Craft",
      desc: "Baristas dedicated to calibrated extractions and delicate latte art."
    },
    {
      id: "gal-8",
      image: "assets/images/gallery_8.jpg",
      title: "Golden Morning Crema",
      category: "Craft",
      desc: "Pure espresso extracted at 9 bars of pressure."
    }
  ],

  reviews: [
    {
      id: "rev-1",
      name: "Ananya R.",
      role: "Google Local Guide • Besant Nagar",
      rating: 5,
      date: "Visited 3 days ago",
      text: "Beautiful space, excellent coffee, and probably the best croissant I've had in Chennai. The Spanish Latte with their Avocado Toast is pure perfection. Definitely my new weekend ritual.",
      highlight: "Best croissant in Chennai"
    },
    {
      id: "rev-2",
      name: "Karthik M.",
      role: "Design Lead & Remote Worker • Alwarpet",
      rating: 5,
      date: "Visited last week",
      text: "The kind of café where you sit down for 30 minutes and somehow stay for three hours. Love the atmosphere, the high-speed WiFi, and the quiet playlist. The Flat White is consistently stellar.",
      highlight: "A space made for lingering"
    },
    {
      id: "rev-3",
      name: "Priya S.",
      role: "Food & Lifestyle Writer • RA Puram",
      rating: 5,
      date: "Visited 2 weeks ago",
      text: "Great coffee, lovely staff, and the brunch menu is fantastic. You can taste the quality in the single-origin beans and the freshly baked breads. Brew & Bean sets a whole new standard for Chennai cafés.",
      highlight: "Sets a whole new standard"
    }
  ],

  instagramFeed: [
    {
      id: "ig-1",
      image: "assets/images/insta_1.jpg",
      likes: "438",
      comments: "29",
      caption: "Mornings that start with a warm cup and good thoughts. ☕✨ #BrewAndBean #ChennaiCafes"
    },
    {
      id: "ig-2",
      image: "assets/images/insta_2.jpg",
      likes: "512",
      comments: "41",
      caption: "Chilled to perfection. Cold brew with an orange peel twist for humid Chennai afternoons. 🍊❄️"
    },
    {
      id: "ig-3",
      image: "assets/images/insta_3.jpg",
      likes: "624",
      comments: "38",
      caption: "Freshly pulled out of the oven at 7:00 AM. Flaky, buttery, and ready for you. 🥐"
    },
    {
      id: "ig-4",
      image: "assets/images/insta_4.jpg",
      likes: "389",
      comments: "19",
      caption: "Tamping with precision. Every single shot is dialed in before our doors open. ☕👌"
    },
    {
      id: "ig-5",
      image: "assets/images/insta_5.jpg",
      likes: "570",
      comments: "34",
      caption: "Uji matcha microfoam on a calm rainy afternoon in Lake View Road. 🍵🌿"
    },
    {
      id: "ig-6",
      image: "assets/images/insta_6.jpg",
      likes: "743",
      comments: "52",
      caption: "When twilight hits Lake View Road, the warm amber lights take over. Come say hi! 🌙✨"
    }
  ],

  faqs: [
    {
      q: "Do you offer vegan and dairy-free milk alternatives?",
      a: "Yes! We offer Oat Milk (Oatly), Almond Milk, and Soy Milk for all hot and iced espresso beverages at a modest ₹40 add-on."
    },
    {
      q: "Is there high-speed Wi-Fi and power outlets for remote working?",
      a: "Absolutely. We provide dedicated high-speed optical fiber Wi-Fi and accessible universal power outlets along our communal tables and booth seats."
    },
    {
      q: "Do you take walk-ins or is booking mandatory?",
      a: "Walk-ins are always warmly welcomed! However, for weekend brunches (Saturday & Sunday 10 AM – 3 PM) and groups of 4 or more, we highly recommend reserving a table online."
    },
    {
      q: "Is Brew & Bean pet friendly?",
      a: "Yes, our outdoor garden patio overlooking Lake View Road is 100% pet-friendly. We even have complimentary water bowls and puppy treats!"
    }
  ]
};

/**
 * Delhi Brother Traders — Product Catalog & Store Configuration
 * Loaded before app.js so everything works seamlessly over file:// and http://.
 */
window.DBT_DATA = {
  coupons: {
    ROYAL15: { discountPercent: 15, minOrder: 1499, label: "15% Off Royal Bridal Offer" },
    DBT10: { discountPercent: 10, minOrder: 599, label: "10% Off Welcome Offer" },
    DELHI200: { flatDiscount: 200, minOrder: 1999, label: "₹200 Off Orders Above ₹1,999" }
  },

  categories: [
    {
      id: "all",
      name: "All Jewellery",
      subtitle: "Complete Collection",
      image: "assets/hero-bridal.jpg"
    },
    {
      id: "bridal-kundan",
      name: "Bridal & Kundan",
      subtitle: "Polki, Meenakari & Dulhan Sets",
      image: "assets/kundan-choker.jpg"
    },
    {
      id: "american-diamond",
      name: "American Diamond",
      subtitle: "AAA CZ Party & Cocktail Sets",
      image: "assets/ad-necklace.jpg"
    },
    {
      id: "oxidised",
      name: "Oxidised Silver",
      subtitle: "Afghan, Tribal & Boho Jhumkas",
      image: "assets/oxidised-jhumka.svg"
    },
    {
      id: "temple",
      name: "Temple Jewellery",
      subtitle: "Antique Matte Gold Heritage",
      image: "assets/temple-haram.svg"
    },
    {
      id: "bangles-accessories",
      name: "Bangles & Tikka",
      subtitle: "Kadas, Maang Tikka & Nath",
      image: "assets/pearl-bangles.jpg"
    }
  ],

  products: [
    {
      id: "dbt-101",
      sku: "DBT-KDN-01",
      name: "Maharani Rajwadi Kundan & Polki Bridal Set",
      category: "bridal-kundan",
      categoryLabel: "Bridal & Kundan",
      price: 2899,
      mrp: 4599,
      rating: 4.9,
      reviews: 184,
      badge: "Bestseller",
      finish: "24K Antique Gold Micron Plated",
      stone: "Hand-Set Glass Kundan & Faux Pearls",
      weight: "145g (Necklace + Jhumkas + Maang Tikka)",
      variants: ["Ruby Maroon", "Emerald Green", "Ivory Pearl"],
      variantLabel: "Gemstone Shade",
      image: "assets/hero-bridal.jpg",
      description:
        "Crafted by heritage karigars for modern Indian brides. This signature Maharani Rajwadi set pairs uncut-look Polki stones with hand-strung pearl clusters and a matching Maang Tikka & Chandbali pair. Skin-friendly, nickel-free alloy base with anti-tarnish lacquer."
    },
    {
      id: "dbt-102",
      sku: "DBT-KDN-02",
      name: "Noor-e-Delhi Emerald Meenakari Choker",
      category: "bridal-kundan",
      categoryLabel: "Bridal & Kundan",
      price: 1649,
      mrp: 2699,
      rating: 4.8,
      reviews: 132,
      badge: "Trending",
      finish: "Matte Gold Polish with Back Meenakari",
      stone: "Pachi Kundan & Hydro Emerald Drops",
      weight: "92g (Choker + Stud Jhumkas)",
      variants: ["Emerald Green", "Rani Pink", "Mint Pastel"],
      variantLabel: "Bead Shade",
      image: "assets/kundan-choker.jpg",
      description:
        "A regal collar-hugging choker featuring hand-painted Meenakari detailing on the reverse and cascading hydro emerald beads. Adjustable braided zari dori ensures a custom fit for lehengas, sarees, and Anarkalis."
    },
    {
      id: "dbt-103",
      sku: "DBT-AD-01",
      name: "Zoya Solitaire American Diamond Necklace Set",
      category: "american-diamond",
      categoryLabel: "American Diamond",
      price: 2199,
      mrp: 3499,
      rating: 4.9,
      reviews: 96,
      badge: "Party Edit",
      finish: "Dual-Tone Rhodium Platinum Finish",
      stone: "AAA Grade Baguette & Round Cubic Zirconia",
      weight: "68g (Necklace + Drop Earrings)",
      variants: ["Pure Silver Rhodium", "Rose Gold", "Champagne Gold"],
      variantLabel: "Plating Tone",
      image: "assets/ad-necklace.jpg",
      description:
        "High-clarity AAA American Diamonds individually prong-set for diamond-like fire under evening lights. Lightweight flexible collar construction makes it effortless for receptions, cocktail nights, and sangeet functions."
    },
    {
      id: "dbt-104",
      sku: "DBT-OXD-01",
      name: "Chandni Peacock Oxidised Jhumka & Kada Combo",
      category: "oxidised",
      categoryLabel: "Oxidised Silver",
      price: 549,
      mrp: 999,
      rating: 4.7,
      reviews: 248,
      badge: "Value Combo",
      finish: "German Silver Antique Oxidised",
      stone: "Hand-Carved Ghungroo & Peacock Motif",
      weight: "58g (Jhumkas + Pair of Bangles)",
      variants: ["Pure Oxidised Silver", "Black Antique Matte"],
      variantLabel: "Finish",
      image: "assets/oxidised-jhumka.svg",
      description:
        "Everyday festive charm straight from our Chandni Chowk archive. Features intricate peacock dome jhumkas with musical ghungroo drops paired with two engraved openable kadas."
    },
    {
      id: "dbt-105",
      sku: "DBT-TMP-01",
      name: "Lakshmi Heritage Kemp Temple Haram Set",
      category: "temple",
      categoryLabel: "Temple Jewellery",
      price: 1999,
      mrp: 3199,
      rating: 4.9,
      reviews: 118,
      badge: "Artisan Pick",
      finish: "Geru Antique Matte Gold Polish",
      stone: "Temple Kemp Ruby & Emerald Cabochons",
      weight: "120g (Long Haram + Temple Jhumkas)",
      variants: ["Antique Gold & Ruby", "Full Kemp Multicolor"],
      variantLabel: "Stone Style",
      image: "assets/temple-haram.svg",
      description:
        "Inspired by traditional South Indian temple iconography, this long Haram showcases sculpted Goddess Lakshmi motifs, rich Kemp cabochons, and delicate gold-bead clusters—ideal with Kanjeevaram and Banarasi silks."
    },
    {
      id: "dbt-106",
      sku: "DBT-BNG-01",
      name: "Jaipuri Polki & Pearl Royal Kada Set (4 Pcs)",
      category: "bangles-accessories",
      categoryLabel: "Bangles & Tikka",
      price: 899,
      mrp: 1499,
      rating: 4.8,
      reviews: 163,
      badge: "Festive Hit",
      finish: "22K Gold Micron Finish",
      stone: "Foil-Backed Polki & Seed Pearls",
      weight: "110g (Set of 4 Bangles)",
      variants: ["Size 2.4 (Small)", "Size 2.6 (Medium)", "Size 2.8 (Large)"],
      variantLabel: "Bangle Size",
      image: "assets/pearl-bangles.jpg",
      description:
        "Stack them solo or pair with glass choodiyan. These four Rajasthani Polki kadas are edged with woven seed-pearl borders and lined smoothly inside for all-day comfort without snagging silk fabrics."
    },
    {
      id: "dbt-107",
      sku: "DBT-BNG-02",
      name: "Rajputi Dulhan Kundan Maang Tikka & Nath Set",
      category: "bangles-accessories",
      categoryLabel: "Bangles & Tikka",
      price: 699,
      mrp: 1199,
      rating: 4.7,
      reviews: 89,
      badge: "Bridal Must-Have",
      finish: "Gold-Plated Brass Alloy",
      stone: "Kundan & Layered Pearl Chain",
      weight: "34g (Tikka + Clip-On Nath)",
      variants: ["Clip-On Non-Pierced", "Pierced Hook"],
      variantLabel: "Nath Type",
      image: "assets/maang-tikka.svg",
      description:
        "Complete your bridal or bridesmaid look with a grand circular Kundan Maang Tikka and comfortable clip-on Maharashtrian/Rajputi Nath featuring a triple-strand pearl sahara chain."
    },
    {
      id: "dbt-108",
      sku: "DBT-OXD-02",
      name: "Banjara Coin Oxidised Hasli Choker Set",
      category: "oxidised",
      categoryLabel: "Oxidised Silver",
      price: 649,
      mrp: 1099,
      rating: 4.8,
      reviews: 174,
      badge: "New Arrival",
      finish: "Aged Brass-Free German Silver",
      stone: "Repoussé Coin Medallions & Ghungroo",
      weight: "72g (Hasli Choker + Studs)",
      variants: ["Classic Silver", "Silver + Mirror Accent"],
      variantLabel: "Edition",
      image: "assets/oxidised-choker.svg",
      description:
        "Bold yet feather-light Indo-western Hasli collar sculpted with vintage coin medallions and tiered ghungroos. Pairs effortlessly with cotton kurtis, linen sarees, and denim jackets."
    }
  ],

  testimonials: [
    {
      name: "Ananya Kapoor",
      city: "South Delhi",
      item: "Maharani Rajwadi Bridal Set",
      rating: 5,
      quote:
        "Wore the Maharani Kundan set for my sister's sangeet and everyone thought it was real jadau gold. Zero skin irritation even after 9 hours!"
    },
    {
      name: "Meera Nair",
      city: "Bengaluru",
      item: "Lakshmi Heritage Temple Haram",
      rating: 5,
      quote:
        "The matte geru gold finish on the Temple Haram looks authentic with my Kanjeevaram saree. Packaging was velvet-lined and arrived in 3 days."
    },
    {
      name: "Riya Boutique Studio",
      city: "Jaipur (Wholesale Partner)",
      item: "Bulk Bridal & Oxidised Assortment",
      rating: 5,
      quote:
        "We source our seasonal bridal and oxidised collections directly from Delhi Brother Traders. Consistent polish quality and unbeatable wholesale margins."
    }
  ]
};

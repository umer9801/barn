export const SEO_CONFIG = {
  siteName: "Kemptville Dairy Barn",
  siteUrl: "https://kemptvilledairybarn.com",
  defaultTitle: "Kemptville Dairy Barn — Ice Cream, Burgers, Pizza & Poutine",
  defaultDescription: "Premium roadside food in Kemptville, Ontario near Ottawa. Fresh soft serve ice cream, loaded poutine, juicy burgers, hot pizza, hot dogs, and thick milkshakes. Family-owned since day one. Order for delivery or pickup through DoorDash & Valley Eats.",
  twitterHandle: "@KemptvilleBarn",
  
  // Business Info for Schema
  business: {
    name: "Kemptville Dairy Barn",
    type: "Restaurant",
    address: {
      streetAddress: "312 King Street",
      addressLocality: "Kemptville",
      addressRegion: "ON",
      postalCode: "K0G 1J0",
      addressCountry: "CA",
    },
    phone: "+1-613-716-1606",
    priceRange: "$$",
    servesCuisine: ["American", "Fast Food", "Ice Cream", "Pizza", "Canadian"],
    openingHours: "Mo-Su 11:00-21:00",
    image: "/og-image.jpg",
  },
  
  // Trending Keywords
  keywords: [
    // Core Location
    "Kemptville ice cream",
    "Kemptville dairy barn",
    "Kemptville restaurant",
    "food near me Kemptville",
    "restaurants near Ottawa",
    "roadside food Ontario",
    
    // Ice Cream Trending
    "soft serve near me",
    "best ice cream Kemptville",
    "ice cream shop Ontario",
    "sundaes near me",
    "milkshakes Kemptville",
    "dessert near me",
    "ice cream delivery",
    
    // Pizza Trending
    "pizza near me Kemptville",
    "best pizza Ontario",
    "pizza delivery Kemptville",
    "fresh pizza near me",
    "pepperoni pizza Kemptville",
    "cheese pizza near me",
    "Canadian pizza toppings",
    "all dressed pizza",
    "vegetarian pizza Ontario",
    "meat lovers pizza",
    "pizza deals near me",
    "cheap pizza Kemptville",
    
    // Poutine Trending
    "poutine near me",
    "best poutine Kemptville",
    "loaded poutine Ontario",
    "authentic Canadian poutine",
    "poutine delivery",
    "gravy and cheese curds",
    
    // Burgers Trending
    "burgers near me Kemptville",
    "best burger Ontario",
    "juicy burgers near me",
    "bacon cheeseburger",
    "fresh burgers Kemptville",
    
    // General Food Trending
    "comfort food near me",
    "family restaurant Kemptville",
    "fast food Ontario",
    "quick bites near me",
    "takeout Kemptville",
    "food delivery near me",
    "late night food Kemptville",
    
    // Delivery & Ordering
    "DoorDash Kemptville",
    "Valley Eats Ontario",
    "food delivery app",
    "online ordering near me",
    "phone order food",
    "pickup near me",
    
    // Local SEO
    "King Street restaurant",
    "Highway 43 food",
    "near Rideau Lakes",
    "close to Brockville",
    "near Prescott Ontario",
    "Ottawa area restaurants",
    
    // Trend-Based
    "Instagram worthy food",
    "foodie spot Ontario",
    "must try Kemptville",
    "hidden gem restaurant",
    "local favorite food",
    "family owned restaurant",
  ],
} as const;

export type PageMeta = {
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
  noindex?: boolean;
};

export function generateMetaTags(pageMeta: PageMeta) {
  const {
    title,
    description,
    keywords = [],
    ogTitle,
    ogDescription,
    ogImage = `${SEO_CONFIG.siteUrl}/og-image.jpg`,
    canonical,
    noindex = false,
  } = pageMeta;

  return [
    { charSet: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { title: title },
    { name: "description", content: description },
    { name: "keywords", content: [...SEO_CONFIG.keywords, ...keywords].join(", ") },
    { name: "author", content: SEO_CONFIG.siteName },
    
    // Open Graph
    { property: "og:site_name", content: SEO_CONFIG.siteName },
    { property: "og:title", content: ogTitle || title },
    { property: "og:description", content: ogDescription || description },
    { property: "og:type", content: "website" },
    { property: "og:image", content: ogImage },
    { property: "og:url", content: canonical || SEO_CONFIG.siteUrl },
    
    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:site", content: SEO_CONFIG.twitterHandle },
    { name: "twitter:title", content: ogTitle || title },
    { name: "twitter:description", content: ogDescription || description },
    { name: "twitter:image", content: ogImage },
    
    // Robots
    ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
  ];
}

export function generateCanonicalLink(path: string) {
  return {
    rel: "canonical",
    href: `${SEO_CONFIG.siteUrl}${path}`,
  };
}

export function generateStructuredData(type: "Organization" | "Restaurant" | "MenuItem", data?: any) {
  const baseSchema = {
    "@context": "https://schema.org",
  };

  switch (type) {
    case "Organization":
      return {
        ...baseSchema,
        "@type": "Organization",
        name: SEO_CONFIG.business.name,
        url: SEO_CONFIG.siteUrl,
        logo: `${SEO_CONFIG.siteUrl}/logo.png`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: SEO_CONFIG.business.phone,
          contactType: "customer service",
        },
      };

    case "Restaurant":
      return {
        ...baseSchema,
        "@type": "Restaurant",
        name: SEO_CONFIG.business.name,
        image: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.business.image}`,
        "@id": SEO_CONFIG.siteUrl,
        url: SEO_CONFIG.siteUrl,
        telephone: SEO_CONFIG.business.phone,
        priceRange: SEO_CONFIG.business.priceRange,
        address: {
          "@type": "PostalAddress",
          ...SEO_CONFIG.business.address,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "11:00",
          closes: "21:00",
        },
        servesCuisine: SEO_CONFIG.business.servesCuisine,
      };

    case "MenuItem":
      return {
        ...baseSchema,
        "@type": "MenuItem",
        ...data,
      };

    default:
      return baseSchema;
  }
}

// Add verified assets and URLs here. Empty values are intentionally not linked.
export const profile = {
  email: "",
  resume: "", // After uploading the public PDF, set to "assets/documents/pranjal-patel-resume.pdf".
  photo: "", // e.g. assets/images/pranjal-patel.webp
  github: "https://github.com/pranjalptll1210-alt",
  linkedin: "https://www.linkedin.com/in/pranjal-jp-patel/",
};
export const evidence = {
  "it-asset-tracker": { screenshot: "", video: "", github: "", live: "" },
  offhour: { screenshot: "", video: "", github: "", live: "" },
  "thrill-pass": {
    screenshot: "",
    mobileScreenshot: "",
    video: "",
    github: "",
    live: "",
  },
  "njit-campus-needs": {
  "live": "https://njit-campus-need.myshopify.com",
  "liveLabel": "Shopify storefront · restricted access",
  "groups": [
    {
      "title": "Storefront & technology",
      "text": "IT310 · E-Commerce Technology · 2026. This collaborative academic project uses Shopify for a student-focused storefront, product collections, navigation, cart and inventory management. Payments were simulated through a test gateway. The evidence establishes a course storefront and its documented architecture, not real sales, measured commercial results or an independently audited security implementation. This project is not officially affiliated with NJIT.",
      "attribution": "Team: Manahil Syed, Jeremiah Silvestre, Mark Lopez Ortiz, Pranjal Patel and Rhon Luigi Reyes. The presentation attributes 20% to each team member; it does not specify individual task ownership.",
      "gallery": [
        {
          "src": "assets/projects/njit-campus-needs/shopify-storefront.webp",
          "alt": "Actual NJIT Campus Needs Shopify storefront with campus photograph, Shop Smart for Spring banner and Campus Must-Haves section.",
          "caption": "Actual Shopify storefront screenshot · IT310, slide 14"
        },
        {
          "src": "assets/projects/njit-campus-needs/technology-diagram.webp",
          "alt": "Architecture diagram: customer browsing flows to the hosted NJIT Campus Needs website, supported by website hosting, e-commerce services and secure data management.",
          "caption": "Technology architecture as documented by the team · IT310, slide 10"
        }
      ],
      "artifacts": [
        {
          "kind": "pdf",
          "src": "assets/projects/njit-campus-needs/capstone-excerpts.pdf",
          "label": "View capstone presentation excerpt",
          "summary": "Selected presentation slides introduce the team and campus marketplace concept, competitor analysis, proposed advantages, Shopify technology, security considerations, website components, legal context and references. The test payment gateway simulates transactions without charging real money. Proposed benefits are project intentions, not measured outcomes. Public storefront availability is unverified and access may be restricted.",
          "slides": "1, 4, 5, 7, 8, 10, 12, 14, 20, 26"
        }
      ]
    }
  ]
},
  baketrack: {
  "groups": [
    {
      "title": "Business Information Systems",
      "text": "CSC-112-01 · Intro to Business Info Systems · Middlesex College, 2025. The team modeled bakery requirements for owners, employees and customers, with use cases, a conceptual data model and application mockups. These are conceptual designs, not live software; the displayed metrics and prices are illustrative.",
      "attribution": "Team: Pranjalben Patel, Tony Barsoum and Rosa Luna. The supplied materials document shared work; individual responsibilities are not specified.",
      "gallery": [
        {
          "src": "assets/projects/baketrack/use-case.webp",
          "alt": "BakeTrack use-case diagram connecting ordering, ingredient tracking, payments, recipes and sales data.",
          "caption": "Use-case model · CSC-112, slide 13"
        },
        {
          "src": "assets/projects/baketrack/conceptual-erd.webp",
          "alt": "Conceptual ERD linking products, inventory, customers, recipes, ingredients, order items, order history, payments and orders.",
          "caption": "Conceptual ERD · CSC-112, slide 14"
        },
        {
          "src": "assets/projects/baketrack/software-mockup.webp",
          "alt": "Conceptual BakeTrack landing page with order management, inventory tracking and customer database features.",
          "caption": "Application landing-page concept · CSC-112, slide 19"
        },
        {
          "src": "assets/projects/baketrack/dashboard-mockup.webp",
          "alt": "Conceptual dashboard showing overview cards, order status, inventory levels and customer lists. Values are illustrative.",
          "caption": "Dashboard mockup · Concept only · CSC-112, slide 20"
        },
        {
          "src": "assets/projects/baketrack/menu-mockups.webp",
          "alt": "Conceptual customer menu showing categories, baked goods and illustrative prices.",
          "caption": "Customer-facing menu mockups · Concept only · CSC-112, slide 22"
        }
      ],
      "artifacts": [
        {
          "kind": "pdf",
          "src": "assets/projects/baketrack/systems-design-excerpts.pdf",
          "label": "View systems design presentation excerpt",
          "summary": "Selected presentation slides cover the project introduction, requirements, use cases, conceptual ERD, data dictionary and application mockups. The mockups describe a proposed system; they do not establish production use or business results.",
          "slides": "1, 4, 13–20, 22"
        }
      ]
    },
    {
      "title": "Database System Concepts",
      "text": "CSC-239-02 · Database System Concepts · Middlesex College, 2025. This course perspective moves from application concepts to relational database implementation evidence: an ERD, third normal form (3NF), table definitions and SQL calculations. Oracle APEX is the documented database platform. The screenshots show academic database work, not production bakery operations.",
      "attribution": "Team: Pranjalben Patel, Tony Barsoum and Ross Barretto. Attribution is at team level; no individual implementation ownership is inferred.",
      "gallery": [
        {
          "src": "assets/projects/baketrack/database-erd.webp",
          "alt": "Database ERD linking customers, employees, orders, order items, products, recipes, recipe ingredients, ingredients and suppliers through keys.",
          "caption": "Database ERD · CSC-239, slide 14"
        },
        {
          "src": "assets/projects/baketrack/normalization-3nf.webp",
          "alt": "Third normal form diagram separating customer, employee, order, sales, recipe, product, ingredient, recipe ingredient and supplier relations with primary and foreign keys.",
          "caption": "Normalization to 3NF · CSC-239, slide 15"
        },
        {
          "src": "assets/projects/baketrack/sql-calculation.webp",
          "alt": "SQL query selects order IDs and amounts, calculates 7 percent tax, and calculates totals including tax using ROUND. The result grid contains sample order values.",
          "caption": "SQL calculation screenshot · CSC-239, slide 27"
        }
      ],
      "artifacts": [
        {
          "kind": "pdf",
          "src": "assets/projects/baketrack/database-excerpts.pdf",
          "label": "View database presentation excerpt",
          "summary": "Selected presentation slides document the database ERD and 3NF model, Order, OrderItem, Product and RecipeIngredient tables, a record update and an order-tax calculation. Order links customers and employees; OrderItem stores quantities and unit prices; RecipeIngredient uses a composite key. SQL examples are course implementation evidence.",
          "slides": "1, 14, 15, 19, 20, 21, 23, 26, 27"
        }
      ]
    }
  ]
},
  uniwell: { screenshot: "", video: "", github: "", live: "" },
};
// Shared scores and remote analytics are deliberately disabled in this release.
// See docs/SUPABASE.md before adding a separately authenticated backend.

// Optional verified evidence per project:
// gallery: [{src: "assets/evidence/offhour/desktop.webp", alt: "Actual storefront", caption: "Desktop storefront"}]
// artifacts: [{kind: "code", src: "assets/evidence/it-asset-tracker/queries.sql", label: "Oracle SQL queries"},
//             {kind: "download", src: "assets/evidence/it-asset-tracker/dashboard.xlsx", label: "Excel dashboard"},
//             {kind: "video", src: "assets/evidence/it-asset-tracker/demo.mp4", captions: "assets/evidence/it-asset-tracker/demo.vtt", label: "Recorded demo"}]
// sections: [{title: "My role", text: "Verified contribution details"}]
// Empty or failed image/code/video assets remain hidden. Never place illustrative artwork in evidence fields.

// Add verified assets and URLs here. Empty values are intentionally not linked.
export const profile = {
  email: "",
  resume: "", // After uploading the public PDF, set to "assets/documents/pranjal-patel-resume.pdf".
  photo: "", // e.g. assets/images/pranjal-patel.webp
  github: "https://github.com/pranjalptll1210-alt",
  linkedin: "https://www.linkedin.com/in/pranjal-jp-patel/",
};
export const evidence = {
  "it-asset-tracker": {
  "github": "https://github.com/pranjalptll1210-alt/IT-Asset-Analytics-Tracker",
  "groups": [
    {
      "title": "From asset records to decisions",
      "text": "Python → spreadsheet data → Oracle relational model → SQL analysis → Excel dashboard. The source models clients, assets and audits with primary and foreign keys. Six analysis queries cover client costs, critical statuses, overdue audits, aging devices and combined lifecycle/security concerns.",
      "attribution": "Independent project by Pranjal Patel. All organizations, assets, costs and security statuses are simulated.",
      "gallery": [
        {
          "src": "assets/projects/it-asset-tracker/dashboard.png",
          "alt": "Actual Excel dashboard showing 500 simulated assets, $697,790 monthly cost and 124 critical vulnerability labels, with client-cost, security-status and device-type charts.",
          "caption": "Original repository dashboard screenshot · simulated data"
        }
      ],
      "artifacts": [
        {
          "kind": "download",
          "src": "assets/projects/it-asset-tracker/dashboard.xls",
          "label": "Download original Excel dashboard"
        },
        {
          "kind": "download",
          "src": "assets/projects/it-asset-tracker/dataset.xls",
          "label": "Download original dataset workbook"
        }
      ]
    },
    {
      "title": "Validation & technical boundaries",
      "text": "The committed workbook contains 500 records with 500 unique asset IDs. Recalculation confirms $697,790 in simulated monthly costs and 124 records labeled Critical Vulnerability. These are dataset totals, not discovered real-world vulnerabilities or savings. The CSV file in the repository is empty; the workbook is the available data evidence.",
      "attribution": "Source inspection also found a lowercase data/ output path, OS spelling inconsistencies and a firewall-condition bug in the generator. A clean end-to-end rerun is therefore not claimed. Oracle execution and production deployment were not independently verified; the original repository is unchanged.",
      "artifacts": [
        {
          "kind": "code",
          "src": "assets/projects/it-asset-tracker/schema.sql",
          "label": "Original Oracle schema"
        },
        {
          "kind": "code",
          "src": "assets/projects/it-asset-tracker/analysis.sql",
          "label": "Original analysis queries"
        },
        {
          "kind": "link",
          "src": "https://github.com/pranjalptll1210-alt/IT-Asset-Analytics-Tracker/blob/main/Python/generate_it_data.py",
          "label": "Inspect original Python generator"
        }
      ]
    }
  ]
},
  "offhour": {
  "github": "https://github.com/pranjalptll1210-alt/is117-brand-studio",
  "live": "https://pranjalptll1210-alt.github.io/is117-brand-studio/",
  "liveLabel": "Published storefront · availability unverified",
  "groups": [
    {
      "title": "A brand with a point of view",
      "text": "OFFHOUR is a streetwear concept for college students and young adults. A modern editorial direction combines dark neutrals, burgundy, oversized type, an original logo and free styling ideas. The actual storefront includes a three-view product gallery, size selection and a temporary demo bag; its product and editorial imagery is explicitly AI-generated concept imagery.",
      "attribution": "Pranjal’s documented work includes brand development, website design, the product gallery and styling guide, with disclosed AI assistance. Audience personas are hypotheses, not customer interview findings.",
      "gallery": [
        {
          "src": "assets/projects/offhour/desktop.png",
          "alt": "Actual OFFHOUR desktop storefront: dark editorial hero, white tee concept image and Off the clock. On your terms. headline.",
          "caption": "Desktop · 1440px local capture of unchanged source",
          "device": "desktop"
        },
        {
          "src": "assets/projects/offhour/mobile.png",
          "alt": "Actual OFFHOUR mobile storefront, with stacked typography and the original concept-imagery disclosure.",
          "caption": "Mobile · 390px local capture of unchanged source",
          "device": "mobile"
        }
      ]
    },
    {
      "title": "Two purchase layouts, one demo task",
      "text": "Separate Build A and Build B prototypes add quantity selection, a calculated total, simulated checkout and order history stored in localStorage. Build B groups the purchase controls together. The main storefront still uses a temporary bag; the prototypes do not process payments or implement the planned SQLite backend.",
      "attribution": "The author’s comparison page documents a preference for Build B. Its classmate-feedback fields remain incomplete, so no external preference or conversion uplift is claimed.",
      "gallery": [
        {
          "src": "assets/projects/offhour/demo-order.png",
          "alt": "Actual OFFHOUR Build B demo checkout and persisted order history for a fictional customer.",
          "caption": "Build B · actual local demo-order capture"
        }
      ],
      "artifacts": [
        {
          "kind": "link",
          "src": "https://github.com/pranjalptll1210-alt/is117-brand-studio/blob/main/public/build-ab.html",
          "label": "Read original A/B comparison"
        },
        {
          "kind": "link",
          "src": "https://github.com/pranjalptll1210-alt/is117-brand-studio/blob/main/public/build-shop.js",
          "label": "Inspect checkout and storage source"
        },
        {
          "kind": "link",
          "src": "https://github.com/pranjalptll1210-alt/is117-brand-studio/tree/main/tests",
          "label": "Browse original automated tests"
        }
      ]
    },
    {
      "title": "What was checked",
      "text": "Fresh local checks reproduced missing-size feedback and a size-M, quantity-two order totaling $56 in both A/B builds. The saved order remained after reload in the same browser. Desktop and mobile renders had no horizontal overflow. The repository also contains gallery, keyboard, reduced-motion and axe browser tests and historical check reports.",
      "attribution": "Fresh checks are technical verification, not customer research. Historical instructor-template validation is not presented as Pranjal’s user-testing results. Published URLs are source-documented; this review environment blocks GitHub Pages, so current hosted availability could not be verified.",
      "artifacts": [
        {
          "kind": "link",
          "src": "https://pranjalptll1210-alt.github.io/is117-brand-studio/build-b.html",
          "label": "Published Build B · availability unverified"
        },
        {
          "kind": "link",
          "src": "https://github.com/pranjalptll1210-alt/is117-brand-studio/blob/main/docs/reviews/campaign.md",
          "label": "Read source verification report"
        }
      ]
    }
  ]
},
  "thrill-pass": {
  "github": "https://github.com/ezinneorekie266/is117-thrillpass",
  "live": "https://ezinneorekie266.github.io/is117-thrillpass/build-b/",
  "liveLabel": "Published Build B · availability unverified",
  "groups": [
    {
      "title": "Research translated into a prototype",
      "text": "Thrill Pass explores adventure discovery in New Jersey and nearby New York. The team compares category browsing with location-first search. The implemented prototype offers one fictional Pine Ridge ATV listing and a demonstration request, rather than real booking inventory, payments or confirmed reservations.",
      "attribution": "Collaborative IS117 project with Ezinne Orekie. Pranjal’s documented contribution is business positioning, persona hypotheses, target-audience research and proposed features. The source does not establish individual ownership of all implementation work.",
      "gallery": [
        {
          "src": "assets/projects/thrill-pass/desktop.png",
          "alt": "Actual Thrill Pass Build B desktop prototype with location search and saved-request section.",
          "caption": "Desktop · 1440px local capture of unchanged source",
          "device": "desktop"
        },
        {
          "src": "assets/projects/thrill-pass/mobile.png",
          "alt": "Actual Thrill Pass Build B mobile prototype showing location input, search and confirmation.",
          "caption": "Mobile · 390px local capture of unchanged source",
          "device": "mobile"
        }
      ],
      "artifacts": [
        {
          "kind": "link",
          "src": "https://github.com/ezinneorekie266/is117-thrillpass/blob/main/docs/pranjal-research.md",
          "label": "Read Pranjal’s research contribution"
        },
        {
          "kind": "link",
          "src": "https://github.com/ezinneorekie266/is117-thrillpass/blob/main/docs/research/research-to-design-decisions.md",
          "label": "Read research-to-design decisions"
        }
      ]
    },
    {
      "title": "Testing, persistence & a clearer status",
      "text": "The team documented successful category and location-search tasks, details, demo requests and retrieval after refresh. Build B was updated to say “Previously saved demo request (from this browser)” so old records are not mistaken for new bookings. Fresh local checks reproduced empty-search feedback, Sussex search, details, saving and reload retrieval.",
      "attribution": "The team preferred Build B for visitors who already know a location. External peer feedback remains outstanding; the comparison is not a controlled A/B experiment or validated customer preference. Personas and proposed features remain hypotheses.",
      "gallery": [
        {
          "src": "assets/projects/thrill-pass/saved-request.png",
          "alt": "Actual Build B confirmation labeled Previously saved demo request (from this browser), showing fictional activity, location, price and status.",
          "caption": "Build B · saved demo request after a local reload"
        }
      ],
      "artifacts": [
        {
          "kind": "link",
          "src": "https://github.com/ezinneorekie266/is117-thrillpass/blob/main/docs/build-ab-testing.md",
          "label": "Read team testing record"
        },
        {
          "kind": "link",
          "src": "https://github.com/ezinneorekie266/is117-thrillpass/blob/main/docs/improve.md",
          "label": "Read documented usability improvement"
        }
      ]
    },
    {
      "title": "Scope of the available build",
      "text": "The category prototype is at the repository root; the documentation’s /build-a/ route is absent from the inspected source, so that unverified route is not offered as a demo link. Build B matches locations containing “Sussex” and stores requests only in this browser. Broader search, date availability and real booking integration remain proposals.",
      "attribution": "Screenshots were captured from unchanged local source. The published Build B URL is documented by the team, but hosted availability could not be verified because GitHub Pages is blocked in this review environment. No recorded project video was found.",
      "artifacts": []
    }
  ]
},
  "njit-campus-needs": {
  "live": "", // Access instructions and owner-supplied demo password are on the case-study page.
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
          "summary": "Selected presentation slides introduce the team and campus marketplace concept, competitor analysis, proposed advantages, Shopify technology, security considerations, website components, legal context and references. The test payment gateway simulates transactions without charging real money. Proposed benefits are project intentions, not measured outcomes. The academic storefront is password-protected; demo access instructions are provided on this case-study page.",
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

/* ═══════════════════════════════════════════════════════════════════
   TOPTEN AGENCY — SITE CONTENT (single source of truth)
   ─────────────────────────────────────────────────────────────────
   EVERYTHING editable lives here: brand, contact, services, process,
   FAQ, portfolio projects, and BOTH language dictionaries.
   Items marked ⚠ REPLACE must be replaced with real information
   before launch (see LAUNCH-CHECKLIST.md).

   Language rules
   • Every bilingual node is { en: "...", bn: "..." }.
   • i18n dictionaries hold all UI/marketing strings by key; the HTML
     carries Bangla inline as a no-JS fallback and references keys via
     data-i18n / data-i18n-attr.
   • Structured blocks (services, process, FAQ, projects) render from
     the arrays below.
   ═══════════════════════════════════════════════════════════════════ */
window.TOPTEN = {

  /* ── Brand ─────────────────────────────────────────────────── */
  brand: {
    name:    { en: "TopTen", bn: "টপটেন" },                    // ⚠ REPLACE with official agency name if different
    tagline: { en: "Digital Agency", bn: "ডিজিটাল এজেন্সি" },
    desc: {
      en: "A digital agency for Bangladeshi businesses. We design and build professional websites that win customer trust — in Bangla and English.",
      bn: "বাংলাদেশি ব্যবসার জন্য ডিজিটাল এজেন্সি। আমরা সুন্দর ওয়েবসাইট বানাই — বাংলা ও ইংরেজি দুই ভাষাতেই, যাতে কাস্টমার আপনাকে বিশ্বাস করে।"
    }
  },

  /* ── Contact ─────────────────────────────────────────────────── */
  contact: {
    // WhatsApp number in international format, digits only (e.g. "8801712345678")
    whatsapp: "8801352078090",
    whatsappDisplay: { en: "+880 1352-078090", bn: "+৮৮০ ১৩৫২-০৭৮০৯০" },
    email: "hemal.akanda.39@gmail.com",
    strapiUrl: "http://localhost:1337",  // Strapi backend (docs/backend-strapi-plan.md) — set to your hosted HTTPS URL in production; empty = disabled
    leadEndpoint: "",  // ⚠ ACTIVATE LEADS: complete the one-time authorization (open the exec URL in your browser → Review Permissions → Advanced → Allow), then paste this URL:
                       // https://script.google.com/macros/s/AKfycbw08_YG_iRzEWJKbT-cma1MQ7vjplt6Fr0hvFjz0s84Uv0iPCbjAQOHyoakc7b7vJJ3/exec
                       // Full instructions: google-apps-script/README.md. Empty = WhatsApp/email compose fallback.                   
    address: { en: "", bn: "" },                      // add when you want it public
    social: { facebook: "", instagram: "", linkedin: "", youtube: "" } // "" = link hidden
  },

  /* ── Portfolio categories (only real ones) ─────────────────── */
  categories: [
    { id: "business-website", label: { en: "Business Website", bn: "বিজনেস ওয়েবসাইট" } },
    { id: "ecom",             label: { en: "E-commerce Catalogue", bn: "ই-কমার্স ক্যাটালগ" } },
    { id: "bilingual",        label: { en: "Bilingual (BN/EN)", bn: "দ্বিভাষিক (বাংলা/ইংরেজি)" } },
    { id: "wordpress",        label: { en: "WordPress", bn: "ওয়ার্ডপ্রেস" } },
    { id: "education",        label: { en: "Education", bn: "শিক্ষা" } },
    { id: "industrial",       label: { en: "Industrial & Construction", bn: "ইন্ডাস্ট্রিয়াল ও কনস্ট্রাকশন" } },
    { id: "corporate",        label: { en: "Corporate", bn: "কর্পোরেট" } }
  ],


  /* ── Tech stack (homepage "আমরা যা দিয়ে বানাই") ─────────────── */
  techStack: [
    { id: "web",    label: { en: "Website", bn: "ওয়েবসাইট" },       items: ["HTML/CSS/JS", "WordPress", "WooCommerce"] },
    { id: "ecom",   label: { en: "E-commerce", bn: "ই-কমার্স" },    items: ["Shopify", "Strapi"] },
    { id: "apps",   label: { en: "Apps & Tools", bn: "অ্যাপস ও টুলস" }, items: ["Shopify apps", "EspoCRM", "Google Apps Script"] },
    { id: "design", label: { en: "Design", bn: "ডিজাইন" },          items: ["Figma"] }
  ],

  /* ── Services (7) ──────────────────────────────────────────── */
  services: [
    {
      id: "business",
      icon: "globe",
      title: { en: "Professional Business Websites", bn: "বিজনেস ওয়েবসাইট" },
      tagline: {
        en: "A complete online presence that makes your business look established and trustworthy from the first visit.",
        bn: "আপনার ব্যবসার জন্য পুরো একটা অনলাইন ঠিকানা — প্রথম দেখাতেই মানুষ বুঝবে, এটা একটা ভালো ব্যবসা।"
      },
      problem: {
        en: "Customers check a business online before they call. Without a proper website, you are invisible to them — or worse, an outdated page makes a good business look unreliable.",
        bn: "কাস্টমাররা ফোন করার আগে অনলাইনে আপনার ব্যবসা খুঁজে দেখে। ভালো ওয়েবসাইট না থাকলে তারা আপনাকে খুঁজেই পাবে না — আর পুরনো পেজ দেখলে ভালো ব্যবসাকেও ভরসা করতে পারবে না।"
      },
      includes: {
        en: ["Home, about, services and contact pages", "Mobile-friendly design that works on any phone", "Bangla and/or English content", "WhatsApp and call buttons", "Google search setup (SEO basics)"],
        bn: ["হোম, পরিচিতি, সেবা ও যোগাযোগের পেজ", "যেকোনো ফোনে সুন্দরভাবে খোলে এমন ডিজাইন", "বাংলা বা ইংরেজি লেখা", "WhatsApp ও কল বাটন", "গুগলে খুঁজে পাওয়ার সেটআপ (SEO বেসিক)"]
      },
      outcome: {
        en: "Your business becomes easy to find, easy to trust, and easy to contact — customers can check you anytime, even when you sleep.",
        bn: "মানুষ সহজে আপনাকে খুঁজে পাবে, ভরসা করবে, আর যোগাযোগ করতে পারবে — রাতেও, আপনি ঘুমিয়ে থাকলেও।"
      }
    },
    {
      id: "wordpress",
      icon: "layout",
      title: { en: "WordPress Website Design & Development", bn: "ওয়ার্ডপ্রেস ওয়েবসাইট ডিজাইন ও তৈরি" },
      tagline: {
        en: "The world's most popular platform — you can update text and photos yourself after launch.",
        bn: "বিশ্বের সবচেয়ে জনপ্রিয় মাধ্যম — সাইট চালু হওয়ার পর লেখা ও ছবি নিজেই বদলাতে পারবেন।"
      },
      problem: {
        en: "Many business owners want a site they can update without calling a developer every time — but self-made WordPress sites often look broken and slow.",
        bn: "অনেক ব্যবসায়ী চান, বারবার কাউকে না ডেকে নিজেই সাইট বদলাতে পারবেন। কিন্তু নিজে বানানো ওয়ার্ডপ্রেস সাইট অনেক সময় ভাঙা আর ধীর হয়।"
      },
      includes: {
        en: ["Professionally designed, custom look", "Easy admin panel in your language", "Training so you can update it yourself", "Only trusted, maintained plugins", "Security and backup setup"],
        bn: ["আপনার ব্যবসার মতো করে সুন্দর ডিজাইন", "সহজ অ্যাডমিন প্যানেল — আপনার ভাষায়", "নিজে বদলাতে শিখিয়ে দেওয়া", "শুধু ভালো প্লাগইন, নিয়মিত দেখভাল করা হয়", "সুরক্ষা ও ব্যাকআপের ব্যবস্থা"]
      },
      outcome: {
        en: "A site that looks professionally made, but that you control — change offers, photos and news anytime without extra cost.",
        bn: "দেখতে সুন্দর সাইট, আর চালানোর দায়িত্ব আপনার হাতে — অফার, ছবি, খবর যখন খুশি বদলান, বাড়তি খরচ ছাড়াই।"
      }
    },
    {
      id: "ecom",
      icon: "bag",
      title: { en: "E-commerce & Online Catalogues", bn: "ই-কমার্স ও অনলাইন ক্যাটালগ" },
      tagline: {
        en: "Show your full product range online, take orders through the site or straight to WhatsApp.",
        bn: "আপনার সব পণ্য অনলাইনে দেখান, অর্ডার নিন সাইট থেকে বা সরাসরি WhatsApp-এ।"
      },
      problem: {
        en: "A shop is limited to the people who walk past it. Photos scattered across a Facebook page are hard to browse and easy to lose.",
        bn: "দোকানে শুধু সামনে দিয়ে যাওয়া মানুষ আসে। আর ফেসবুক পেজে ছবি ছড়িয়ে থাকে — খুঁজে পাওয়া কঠিন, হারিয়েও যায়।"
      },
      includes: {
        en: ["Organised product catalogue with prices", "Product categories and search", "Order or enquiry flow (cart / WhatsApp order)", "Delivery information pages", "Easy product updates"],
        bn: ["দামসহ গোছানো পণ্যের তালিকা", "পণ্যের ধরন আর খোঁজার ব্যবস্থা", "অর্ডার করার ব্যবস্থা (কার্ট / WhatsApp অর্ডার)", "ডেলিভারি তথ্য পেজ", "সহজে পণ্য বদলানো"]
      },
      outcome: {
        en: "Customers browse your full range day and night, share product links, and order without visiting the shop.",
        bn: "কাস্টমার দিন-রাত আপনার সব পণ্য দেখতে পারবে, লিংক শেয়ার করতে পারবে, আর দোকানে না এসেই অর্ডার করতে পারবে।"
      }
    },
    {
      id: "redesign",
      icon: "refresh",
      title: { en: "Website Redesign & Modernization", bn: "ওয়েবসাইট নতুন করে সাজানো" },
      tagline: {
        en: "Turn an old, slow or broken website into a modern one — without losing your content or Google ranking.",
        bn: "পুরনো, ধীর বা ভাঙা ওয়েবসাইট নতুন করে সাজাই — আপনার লেখা আর গুগলের জায়গা, কিছুই হারাবে না।"
      },
      problem: {
        en: "A website built years ago quietly drives customers away: tiny text, broken links, slow loading on mobile. Visitors leave within seconds.",
        bn: "অনেক দিন আগের ওয়েবসাইট দেখে কাস্টমার চলে যায় — ছোট লেখা, ভাঙা লিংক, মোবাইলে ধীরে খোলে। মানুষ কয়েক সেকেন্ডেই বেরিয়ে যায়।"
      },
      includes: {
        en: ["Full design refresh in your brand's look", "Mobile-first rebuild", "Content migration without losing pages", "Speed optimization", "Google ranking protection (redirects, SEO)"],
        bn: ["আপনার ব্যবসার রঙে-ঢঙে পুরো ডিজাইন নতুন করে সাজানো", "মোবাইলে ভালোভাবে চলে, এভাবে নতুন করে বানানো", "কোনো পেজ না হারিয়ে সব লেখা সরিয়ে নেওয়া", "সাইট দ্রুত খোলার ব্যবস্থা", "গুগলে আপনার জায়গা যাতে না হারায়, সেই ব্যবস্থা (রিডাইরেক্ট, SEO)"]
      },
      outcome: {
        en: "The same business, a completely different first impression — visitors stay longer and contact you more.",
        bn: "ব্যবসা একই, কিন্তু প্রথম দেখায় মনে হবে একদম নতুন — মানুষ বেশি সময় থাকবে, যোগাযোগও বাড়বে।"
      }
    },
    {
      id: "care",
      icon: "shield",
      title: { en: "Maintenance & Ongoing Care", bn: "ওয়েবসাইটের নিয়মিত দেখভাল" },
      tagline: {
        en: "Updates, backups, security and small changes — your website stays healthy month after month.",
        bn: "আপডেট, ব্যাকআপ, সুরক্ষা আর ছোট ছোট বদল — মাসের পর মাস আপনার সাইট ভালো থাকবে।"
      },
      problem: {
        en: "Websites are not one-time work: plugins age, content gets old, small errors appear. An abandoned site slowly breaks and loses customer trust.",
        bn: "ওয়েবসাইট একবার বানালেই শেষ নয় — প্লাগইন পুরনো হয়, লেখা পুরনো হয়, ছোট ছোট সমস্যা আসে। দেখভাল না করলে সাইট ধীরে ধীরে নষ্ট হয়, কাস্টমারের ভরসাও কমে যায়।"
      },
      includes: {
        en: ["Regular updates and security checks", "Automatic backups", "Content and photo changes on request", "Uptime monitoring", "Priority help over WhatsApp"],
        bn: ["নিয়মিত আপডেট ও সুরক্ষা দেখা", "নিজে থেকেই ব্যাকআপ", "প্রয়োজনে লেখা ও ছবি বদল", "সাইট ঠিকমতো চলছে কি না, সেটা দেখা", "WhatsApp-এ দ্রুত সাহায্য"]
      },
      outcome: {
        en: "You never have to think about the technical side — your site just keeps working, and help is one message away.",
        bn: "কঠিন দিকগুলো নিয়ে আপনাকে ভাবতে হবে না — সাইট চলতে থাকবে, আর সাহায্য লাগলে একটা মেসেজই যথেষ্ট।"
      }
    },
    {
      id: "landing",
      icon: "rocket",
      title: { en: "Landing Pages & Campaign Websites", bn: "ল্যান্ডিং পেজ ও ক্যাম্পেইন সাইট" },
      tagline: {
        en: "One focused page for one goal — a new product, an offer, or an ad campaign that needs to convert.",
        bn: "একটাই কাজের জন্য একটা পেজ — নতুন পণ্য, অফার, বা বিজ্ঞাপন থেকে কাস্টমার পাওয়ার জন্য।"
      },
      problem: {
        en: "Sending ad traffic to a crowded homepage wastes money. Visitors get confused and leave without acting.",
        bn: "বিজ্ঞাপন দেখে আসা মানুষকে ভরা হোমপেজে পাঠালে টাকা নষ্ট হয়। তারা বুঝতে না পেরে কিছু না করেই চলে যায়।"
      },
      includes: {
        en: ["Single-goal page structure", "Clear call-to-action (call, WhatsApp, order)", "Fast load even on slow connections", "Facebook/Google ad-friendly setup", "Simple enquiry form"],
        bn: ["একটাই কাজের জন্য সাজানো পেজ", "পরিষ্কার করে বলা থাকবে কী করতে হবে (কল, WhatsApp, অর্ডার)", "ধীর ইন্টারনেটেও দ্রুত খোলে", "Facebook/Google বিজ্ঞাপনের জন্য তৈরি সেটআপ", "জানতে চাওয়ার সহজ ফর্ম"]
      },
      outcome: {
        en: "Every taka of your campaign budget works harder — more of the visitors you paid for actually contact you.",
        bn: "বিজ্ঞাপনের প্রতিটি টাকা কাজে লাগবে — যাদের জন্য টাকা দিয়েছেন, তাদের বেশি মানুষই যোগাযোগ করবে।"
      }
    },
    {
      id: "bilingual",
      icon: "lang",
      title: { en: "Bilingual Websites (Bangla ↔ English)", bn: "বাংলা-ইংরেজি ওয়েবসাইট" },
      tagline: {
        en: "Proper Bangla that renders beautifully — not broken text — with a one-click switch to English.",
        bn: "সুন্দর, পরিষ্কার বাংলা — ভাঙা লেখা নয় — এক ক্লিকে ইংরেজিতে বদলে যাবে।"
      },
      problem: {
        en: "Most local sites either show broken Bangla characters or English-only pages that ordinary customers can't fully read. Both lose trust.",
        bn: "অনেক সাইটে বাংলা ভেঙে যায়, আবার অনেক সাইট শুধু ইংরেজিতে থাকে — সাধারণ কাস্টমার পুরোটা পড়তে পারে না। দুটোতেই ভরসা কমে যায়।"
      },
      includes: {
        en: ["Professional Bangla webfonts", "Full Bangla + English versions of every page", "One-click language switch, remembered per visitor", "Correct Bangla reading comfort (line height, size)", "Search-friendly in both languages"],
        bn: ["সুন্দর বাংলা লেখার ধরন", "প্রতিটি পেজের পুরো বাংলা ও ইংরেজি লেখা", "এক ক্লিকে ভাষা বদল — আপনার পছন্দ মনে রাখা হয়", "বাংলা পড়তে আরাম হয় (লাইনের ফাঁক, লেখার আকার)", "দুই ভাষাতেই গুগলে খুঁজে পাওয়া যায়"]
      },
      outcome: {
        en: "Every customer reads comfortably in their own language — and a bilingual site itself shows how seriously you take your business.",
        bn: "প্রতিটি কাস্টমার নিজের ভাষায় আরামে পড়তে পারবে — আর দুই ভাষার সাইট দেখেই বোঝা যাবে, আপনি ব্যবসাকে কতটা গুরুত্ব দেন।"
      }
    }
  ],

  /* ── Process (6 steps) ─────────────────────────────────────── */
  process: [
    {
      title: { en: "Discovery & Consultation", bn: "আলাপ ও পরামর্শ" },
      desc: {
        en: "We talk about your business, your customers and your goals — in plain language, over a call, WhatsApp or in person. No technical words needed.",
        bn: "আপনার ব্যবসা, কাস্টমার আর লক্ষ্য নিয়ে কথা বলি — সহজ ভাষায়, ফোনে, WhatsApp-এ বা সামনাসামনি। কঠিন কোনো কথা লাগবে না।"
      }
    },
    {
      title: { en: "Planning & Clear Quote", bn: "পরিকল্পনা ও পরিষ্কার কোটেশন" },
      desc: {
        en: "We plan the pages and features your business actually needs, then give you a written quote — so you know the full cost before anything starts.",
        bn: "আপনার ব্যবসার আসলেই যা দরকার, সেটাই ঠিক করি, তারপর লিখে খরচ জানিয়ে দিই — কাজ শুরুর আগেই পুরো খরচ জেনে নেবেন।"
      }
    },
    {
      title: { en: "Design & Development", bn: "ডিজাইন ও তৈরি" },
      desc: {
        en: "We design the look and build the site, checking with you at each stage — you see progress, not surprises at the end.",
        bn: "সাইটের দেখতে কেমন হবে, সেটা সাজাই আর সাইট বানাই — প্রতিটি ধাপে আপনাকে দেখিয়ে। শেষে হঠাৎ কিছু নয়, ধাপে ধাপে কাজ দেখতে পাবেন।"
      }
    },
    {
      title: { en: "Review & Refinement", bn: "দেখে নেওয়া ও ঠিক করা" },
      desc: {
        en: "You test the site on your own phone. We fix everything you flag — text, colours, photos — until it feels right for your business.",
        bn: "আপনি নিজের ফোনে সাইট দেখে নেন। লেখা, রং, ছবি — যা ঠিক লাগবে না, সব ঠিক করে দিই, যতক্ষণ না আপনার মনমতো হয়।"
      }
    },
    {
      title: { en: "Launch & Handover", bn: "চালু করা ও বুঝিয়ে দেওয়া" },
      desc: {
        en: "We publish the site on your domain, connect Google, and show you (or your staff) how everything works — you own it fully.",
        bn: "আপনার ডোমেইনে সাইট চালু করি, গুগলের সঙ্গে যুক্ত করি, আর সব কীভাবে কাজ করে বুঝিয়ে দিই — সাইট পুরোপুরি আপনার।"
      }
    },
    {
      title: { en: "Ongoing Support", bn: "নিয়মিত সাপোর্ট" },
      desc: {
        en: "After launch we stay reachable on WhatsApp — for updates, questions or a care plan, whenever you need us.",
        bn: "সাইট চালু হয়ে গেলেও আমাদের কাজ শেষ নয়। পরে কোনো সাহায্য লাগলে WhatsApp-এ আমরা পাশে আছি।"
      }
    }
  ],

  /* ── FAQ (8) ───────────────────────────────────────────────── */
  faq: [
    {
      q: { en: "What types of businesses do you work with?", bn: "কোন কোন ধরনের ব্যবসার সাথে কাজ করেন?" },
      a: {
        en: "Shops, clinics, manufacturers, service companies, schools, restaurants, exporters — any Bangladeshi business that needs a professional online presence, from first website to full redesign.",
        bn: "দোকান, ক্লিনিক, কারখানা, সার্ভিস কোম্পানি, স্কুল, রেস্টুরেন্ট, রপ্তানিকারক — যেকোনো বাংলাদেশি ব্যবসার জন্য ওয়েবসাইট বানাই। প্রথম ওয়েবসাইট হোক বা পুরোনো সাইট নতুন করে সাজানো — দুটোই করি।"
      }
    },
    {
      q: { en: "How does the project process work?", bn: "কাজটা কীভাবে এগোয়?" },
      a: {
        en: "Six clear steps: consultation → planning with a written quote → design & development → your review → launch → ongoing support. You always know what stage we are at and what happens next.",
        bn: "৬টা ধাপে কাজ করি: কথা বলা → লিখিত কোটেশনসহ পরিকল্পনা → ডিজাইন করে বানানো → আপনি দেখে জানাবেন → চালু করা → পরে সাহায্য। কোন ধাপে আছি, পরের ধাপে কী হবে — সবসময় জানিয়ে দিই।"
      }
    },
    {
      q: { en: "How long does a website project take?", bn: "ওয়েবসাইট বানাতে কতদিন লাগে?" },
      a: {
        en: "It depends on the size — a focused business website is usually faster than a full e-commerce catalogue. After the consultation you get a written timeline with the quote, so there are no surprises.",
        bn: "সাইট কত বড়, তার ওপর নির্ভর করে। ছোট বিজনেস সাইট সাধারণত তাড়াতাড়ি হয়, বড় অনলাইন দোকান একটু বেশি সময় নেয়। কথা বলার পর কোটেশনের সাথে লিখিত সময়সূচি দিয়ে দিই, তাই পরে কোনো চমক থাকবে না।"
      }
    },
    {
      q: { en: "What information do you need from me?", bn: "আমার কাছ থেকে কী কী তথ্য লাগবে?" },
      a: {
        en: "Your business details, services or products, photos if you have them, and your logo if one exists. If something is missing, we help you create it — you won't be left to figure it out alone.",
        bn: "আপনার ব্যবসার তথ্য, সার্ভিস বা পণ্যের তালিকা, থাকলে ছবি আর লোগো। কিছু না থাকলে আমরা বানিয়ে দিই — আপনাকে একা ভাবতে হবে না।"
      }
    },
    {
      q: { en: "Do you provide maintenance after launch?", bn: "ওয়েবসাইট চালু হওয়ার পরও কি সাহায্য করেন?" },
      a: {
        en: "Yes — support after launch is part of how we work. We stay reachable on WhatsApp, and for ongoing care there are simple monthly care arrangements.",
        bn: "হ্যাঁ, অবশ্যই। সাইট চালু হয়ে গেলেও আমাদের কাজ শেষ নয়। WhatsApp-এ যেকোনো সময় লিখতে পারেন, আর নিয়মিত দেখভালের জন্য সহজ মাসিক ব্যবস্থাও আছে।"
      }
    },
    {
      q: { en: "Can you redesign my existing website?", bn: "আমার পুরোনো ওয়েবসাইট কি নতুন করে সাজাতে পারবেন?" },
      a: {
        en: "Yes. We keep your content, domain and Google ranking safe while giving the site a completely new, mobile-friendly design.",
        bn: "হ্যাঁ, পারি। আপনার লেখা, ডোমেইন আর গুগলে র‍্যাংকিং যেমন আছে তেমনই থাকবে — শুধু সাইটের চেহারা হবে একদম নতুন, আর মোবাইলে সুন্দরভাবে চলবে।"
      }
    },
    {
      q: { en: "Will the website work well on mobile?", bn: "ওয়েবসাইট কি মোবাইলে ভালো কাজ করবে?" },
      a: {
        en: "That is the first thing we design for. Most of your customers will visit from a phone, so every page is built and tested on real mobile screens before launch.",
        bn: "মোবাইলই আমাদের প্রথম চিন্তা। আপনার বেশিরভাগ কাস্টমার ফোন থেকে আসবেন, তাই প্রতিটি পেজ চালুর আগে আসল মোবাইলে বানিয়ে পরীক্ষা করে দেখি।"
      }
    },
    {
      q: { en: "How can I discuss my project?", bn: "আমার প্রজেক্ট নিয়ে কীভাবে কথা বলব?" },
      a: {
        en: "Message us on WhatsApp or send an email — in Bangla or English, whatever is comfortable. We reply and set up a short conversation about your business.",
        bn: "WhatsApp-এ মেসেজ দিন, বা ইমেইল পাঠান — বাংলা বা ইংরেজি, যেভাবে আপনার সুবিধা। আমরা উত্তর দিয়ে আপনার ব্যবসা নিয়ে অল্প সময়ের একটা আলাপের সময় ঠিক করে দিই।"
      }
    }
  ],

  /* ── Projects (2 real builds — honesty policy: spec §2) ────── */
  projects: [
    {
      slug: "fedex-shipping-rates",
      coverType: "screenshot",
      client: "TeamzLab",
      title: {
        en: "FedEx Shipping Rates",
        bn: "FedEx শিপিং রেট"
      },
      industry: { en: "E-commerce — FedEx Shipping Setup", bn: "অনলাইন দোকান — FedEx শিপিং সেটআপ" },
      year: "2026",
      categories: ["ecom", "wordpress"],
      services: {
        en: ["Live FedEx rates at checkout", "Automatic labels after purchase", "Order tracking on your site", "Self-serve return portal", "WordPress + WooCommerce plugin, FedEx API"],
        bn: ["চেকআউটে FedEx-এর আসল ভাড়া", "অর্ডারের পর নিজে থেকেই লেবেল তৈরি", "নিজের সাইটেই পার্সেল ট্র্যাক করা", "কাস্টমার নিজে ফেরতের লেবেল বানাতে পারে", "WordPress + WooCommerce প্লাগইন, FedEx API"]
      },
      images: {
        cover: "fx-cover.webp",
      },
      liveUrl: "https://fedex.teamzlab.com/",
    },
    {
      slug: "ittehad-erp",
      coverType: "screenshot",
      client: "Al Ittehad Society",
      title: {
        en: "Society Management System — Members, Savings, Loans & Accounts",
        bn: "সোসাইটি পরিচালনার সিস্টেম — সদস্য, সঞ্চয়, ঋণ ও হিসাব"
      },
      industry: { en: "Community Society — Savings & Welfare", bn: "সোসাইটি — সঞ্চয় ও কল্যাণ" },
      year: "2026",
      categories: ["business-website"],
      services: {
        en: ["Public Bangla website with member portal", "Monthly member savings (chanda) and contributions", "Loans, expenses and investments", "Double-entry accounting ledger", "11 roles and 4 approval workflows", "Admin panel with notifications"],
        bn: ["বাংলায় সাইট আর সদস্যদের পোর্টাল", "সদস্যদের মাসিক সঞ্চয় (চাঁদা) ও অবদান", "ঋণ, খরচ ও বিনিয়োগ", "জমা-খরচের স্বচ্ছ হিসাবের খাতা", "১১টি ভূমিকা আর ৪ ধাপের অনুমোদন", "নোটিফিকেশনসহ অ্যাডমিন প্যানেল"]
      },
      images: {
        cover: "it-cover.webp",
      },
      liveUrl: "https://ittehad.rf.gd/",
    },
    {
      slug: "design-decor",
      coverType: "screenshot",
      client: "Design & Decor",
      title: {
        en: "Website for a Design-Build Firm — Interiors, Exteriors & Product Catalogue",
        bn: "ঘর ও বাইরের ডিজাইন করা কোম্পানির ওয়েবসাইট — পণ্যের তালিকাসহ"
      },
      industry: { en: "Architecture, Interior & Landscape — Design-Build", bn: "ঘর ও বাইরের ডিজাইন, ল্যান্ডস্কেপসহ" },
      year: "2026",
      categories: ["business-website", "ecom"],
      services: {
        en: ["Design-build services: interior, architectural, landscape", "E-commerce style catalogue", "Product pages with pricing tiers", "Shopping cart & enquiry flow", "Delivery project album", "Mobile shop experience", "SEO setup"],
        bn: ["ইন্টেরিয়র, আর্কিটেকচার ও ল্যান্ডস্কেপ সার্ভিস", "পণ্যের ক্যাটালগ, অনলাইন দোকানের মতো", "দামসহ পণ্যের পেজ", "কার্ট ও জানতে চাওয়ার ব্যবস্থা", "শেষ করা কাজের ছবির অ্যালবাম", "মোবাইলে সহজ কেনাকাটা", "SEO সেটআপ"]
      },
      images: {
        cover: "dd-home.webp",
      },
      liveUrl: "https://designdecor.com.bd/",
    },
    {
      slug: "equipments-parts",
      coverType: "screenshot",
      client: "Equipments Parts Collection",
      title: {
        en: "Bilingual Catalogue Site for a Heavy-Equipment Parts Distributor",
        bn: "ভারী যন্ত্রপাতির যন্ত্রাংশ বিক্রেতার দুই ভাষার ক্যাটালগ সাইট"
      },
      industry: { en: "Industrial — Heavy Equipment Spare Parts", bn: "ভারী যন্ত্রপাতির যন্ত্রাংশ" },
      year: "2026",
      categories: ["business-website", "industrial", "bilingual"],
      services: {
        en: ["Bilingual catalogue (EN + Bangla)", "Brand catalogues: CTP, HANDOK, ITR, JIC", "Category-based product browsing", "Request-a-quote flow", "Company & contact pages"],
        bn: ["দুই ভাষায় ক্যাটালগ (ইংরেজি + বাংলা)", "ব্র্যান্ড ক্যাটালগ: CTP, HANDOK, ITR, JIC", "ধরন অনুযায়ী পণ্য খোঁজা", "দাম জানতে চাওয়ার ব্যবস্থা", "কোম্পানি ও যোগাযোগের পেজ"]
      },
      images: {
        cover: "ep-cover.webp",
      },
      liveUrl: "https://equipmentspartscollection.com/",
    },
    {
      slug: "skincare-stylist",
      coverType: "screenshot",
      client: "SkinCare Stylist",
      title: {
        en: "Editorial Skincare Publication in WordPress",
        bn: "ওয়ার্ডপ্রেসে স্কিনকেয়ার নিয়ে লেখালেখির সাইট"
      },
      industry: { en: "Beauty & Skincare — Content", bn: "বিউটি ও স্কিনকেয়ার — লেখালেখি" },
      year: "2026",
      categories: ["business-website", "wordpress"],
      services: {
        en: ["WordPress design & development", "Custom Elementor layouts", "Editorial serif identity", "Blog & About structure", "On-site search", "Managed hosting setup"],
        bn: ["ওয়ার্ডপ্রেসে ডিজাইন ও তৈরি", "Elementor-এ আলাদা করে সাজানো পেজ", "পত্রিকার মতো পরিচ্ছন্ন লেখার স্টাইল", "ব্লগ ও আমাদের সম্পর্কে পেজ", "সাইটে খোঁজার ব্যবস্থা", "হোস্টিং ঠিক করে দেওয়া"]
      },
      images: {
        cover: "sc-cover.webp",
      },
      liveUrl: "https://skincarestylist.com/",
    },
    {
      slug: "vaygains",
      coverType: "screenshot",
      client: "VAYGA (VayGains)",
      title: {
        en: "Corporate Site for a Commercial Insurance Brokerage",
        bn: "ব্যবসার ইনস্যুরেন্স কোম্পানির কর্পোরেট সাইট"
      },
      industry: { en: "Insurance — B2B Services", bn: "ইনস্যুরেন্স — ব্যবসার জন্য সেবা" },
      year: "2026",
      categories: ["business-website", "corporate", "wordpress"],
      services: {
        en: ["WordPress corporate website", "Industries & approach pages", "Consultation request flow", "Dark cinematic art direction"],
        bn: ["ওয়ার্ডপ্রেসে কোম্পানির ওয়েবসাইট", "সেবার খাত ও কাজের ধরনের পেজ", "পরামর্শ চাওয়ার ব্যবস্থা", "গাঢ় রঙের সিনেমার মতো ডিজাইন"]
      },
      images: {
        cover: "vy-cover.webp",
      },
      liveUrl: "https://vaygains.com",
    },
    {
      slug: "perbelo",
      coverType: "screenshot",
      client: "Perbelo (পারবেলো)",
      title: {
        en: "K-Beauty Online Shop in Bangla",
        bn: "বাংলায় কে-বিউটি অনলাইন শপ"
      },
      industry: { en: "Beauty & Skincare — E-commerce", bn: "বিউটি ও স্কিনকেয়ার — ই-কমার্স" },
      year: "2026",
      categories: ["ecom", "bilingual"],
      services: {
        en: ["Online shop (WordPress + WooCommerce)", "Category navigation: eyes, face, body, lips, skin type, baby care", "Product search", "Cart and sign-in flow", "Brand showcases (Missha, COSRX)", "Bangla-first storefront"],
        bn: ["অনলাইন দোকান (ওয়ার্ডপ্রেস + WooCommerce)", "সহজে খুঁজে পাওয়ার ব্যবস্থা: চোখ, মুখ, শরীর, ঠোঁট, ত্বকের ধরন, বেবি কেয়ার", "পণ্য খোঁজার ব্যবস্থা", "কার্ট ও লগইন ব্যবস্থা", "ব্র্যান্ডের পরিচয় (Missha, COSRX)", "বাংলায় সাজানো দোকান"]
      },
      images: {
        cover: "pb-cover.webp",
      },
      liveUrl: "https://perbelo.com/",
    },
    {
      slug: "sheba-supplier",
      coverType: "screenshot",
      client: "সেবা সাপ্লায়ার বিডি (Sheba Supplier BD)",
      title: {
        en: "Bangla-First Site for a Dhaka Construction Supplier",
        bn: "ঢাকার নির্মাণ সামগ্রী সরবরাহকারীর বাংলা সাইট"
      },
      industry: { en: "Construction Materials & Engineering Services", bn: "নির্মাণ সামগ্রী ও ইঞ্জিনিয়ারিং সেবা" },
      year: "2026",
      categories: ["business-website", "industrial", "bilingual"],
      services: {
        en: ["Bangla-first business website", "Service pages: RAJUK/NHA support, electrical, sanitary-plumbing, CCTV", "Quote request + WhatsApp contact", "English version toggle", "Fast static build"],
        bn: ["বাংলায় ব্যবসার ওয়েবসাইট", "সেবার পেজ: RAJUK/NHA-র কাজ, ইলেকট্রিক, স্যানিটারি-প্লাম্বিং, CCTV", "দাম জানতে চাওয়া + WhatsApp-এ যোগাযোগ", "ইংরেজিতে বদলানোর বোতাম", "দ্রুত খোলে এমন হালকা সাইট"]
      },
      images: {
        cover: "sb-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/sheba-supplier-bd/",
    },
    {
      slug: "skylark-education",
      coverType: "screenshot",
      client: "Skylark Education",
      title: {
        en: "English-Learning Platform for SSC & HSC Students",
        bn: "এসএসসি ও এইচএসসি শিক্ষার্থীদের ইংরেজি শেখার সাইট"
      },
      industry: { en: "Education — English Learning", bn: "শিক্ষা — ইংরেজি শেখা" },
      year: "2026",
      categories: ["education", "business-website"],
      services: {
        en: ["Education platform design", "Section library: grammar, literature, academic, writing", "Board questions & admission resources", "On-site search", "Login / registration flow"],
        bn: ["শেখার সাইটের ডিজাইন", "আলাদা আলাদা অংশ: গ্রামার, সাহিত্য, পড়াশোনা, লেখা", "বোর্ড প্রশ্ন ও ভর্তির উপকরণ", "সাইটে খোঁজার ব্যবস্থা", "লগইন ও অ্যাকাউন্ট খোলার ব্যবস্থা"]
      },
      images: {
        cover: "sk-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/skylark-education/",
    },
    {
      slug: "zikrabd",
      coverType: "screenshot",
      client: "ZikraBD",
      title: {
        en: "Bangla Online Shop with Nationwide COD Delivery",
        bn: "সারা দেশে ক্যাশ অন ডেলিভারিসহ বাংলা অনলাইন দোকান"
      },
      industry: { en: "E-commerce — Mother & Baby, Lifestyle", bn: "অনলাইন দোকান — মা ও শিশু, লাইফস্টাইল" },
      year: "2026",
      categories: ["ecom", "bilingual"],
      services: {
        en: ["Bangla online shop", "Category catalogue with product counts", "Product search", "Track-order flow", "Cart + customer sign-up", "Hot deals section", "WhatsApp contact"],
        bn: ["বাংলা অনলাইন দোকান", "পণ্যের সংখ্যাসহ ধরন অনুযায়ী তালিকা", "পণ্য খোঁজার ব্যবস্থা", "অর্ডার কোথায় আছে, দেখার ব্যবস্থা", "কার্ট + কাস্টমার অ্যাকাউন্ট খোলা", "বিশেষ ছাড়ের অংশ", "WhatsApp যোগাযোগ"]
      },
      images: {
        cover: "zk-cover.webp",
      },
      liveUrl: "https://zikrabd.surge.sh/index.html",
    },
    {
      slug: "glassy-international",
      coverType: "screenshot",
      client: "Glassy International Ltd",
      title: {
        en: "WordPress Catalogue & Enquiry Site for an Apparel Buying House",
        bn: "পোশাক বায়িং হাউসের ওয়ার্ডপ্রেস ক্যাটালগ সাইট — দাম জানতে চাওয়ার ব্যবস্থাসহ"
      },
      industry: { en: "Apparel Buying House — Garments Export", bn: "পোশাক বায়িং হাউস — গার্মেন্টস রপ্তানি" },
      year: "2026",
      categories: ["business-website", "ecom", "wordpress", "corporate"],
      services: {
        en: ["WordPress catalogue website", "38-product catalogue with categories & search", "Product enquiry flow", "Company profile & certifications", "Elementor-editable content", "Live chat"],
        bn: ["ওয়ার্ডপ্রেসে পণ্যের ক্যাটালগ সাইট", "ধরন ও খোঁজার ব্যবস্থাসহ ৩৮টি পণ্যের তালিকা", "পণ্য সম্পর্কে জানতে চাওয়ার ব্যবস্থা", "কোম্পানির পরিচয় ও সার্টিফিকেট", "Elementor দিয়ে নিজেই বদলানো যায় এমন লেখা", "সরাসরি চ্যাট"]
      },
      images: {
        cover: "gi-cover.webp",
      },
      liveUrl: "https://glassyinternational.com/",
    },
    {
      slug: "signora-shop",
      coverType: "screenshot",
      client: "Signora Shop (সিগনোরা)",
      title: {
        en: "Premium Bengali Cosmetics E-commerce Frontend",
        bn: "বাংলায় প্রিমিয়াম প্রসাধনীর অনলাইন দোকান"
      },
      industry: { en: "Beauty & Cosmetics — E-commerce", bn: "বিউটি ও কসমেটিকস — অনলাইন দোকান" },
      year: "2026",
      categories: ["ecom", "bilingual"],
      services: {
        en: ["Bengali e-commerce storefront", "36-product catalogue with categories & search", "Cart, wishlist & coupons", "Cash-on-delivery checkout", "Order tracking", "Beauty blog"],
        bn: ["বাংলা অনলাইন দোকান", "ধরন ও খোঁজার ব্যবস্থাসহ ৩৬টি পণ্যের তালিকা", "কার্ট, পছন্দের তালিকা ও কুপন", "ক্যাশ অন ডেলিভারিতে কেনা", "অর্ডার কোথায় আছে, দেখার ব্যবস্থা", "বিউটি ব্লগ"]
      },
      images: {
        cover: "sg-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/signora-shop/",
    },
    {
      slug: "khanafa-restaurant",
      coverType: "screenshot",
      client: "Khanafa",
      title: {
        en: "Fast-Food Restaurant Website — Mirpur-1, Dhaka",
        bn: "ফাস্ট-ফুড রেস্টুরেন্ট ওয়েবসাইট — মিরপুর-১, ঢাকা"
      },
      industry: { en: "Restaurant — Fast Food", bn: "রেস্টুরেন্ট — ফাস্ট ফুড" },
      year: "2026",
      categories: ["business-website"],
      services: {
        en: ["Restaurant website", "55-dish menu in 14 categories", "Foodpanda ordering", "Google reviews showcase", "Gallery", "Contact & directions"],
        bn: ["রেস্টুরেন্ট ওয়েবসাইট", "১৪ ধরনের ৫৫টি খাবারের মেনু", "Foodpanda-তে অর্ডার", "গুগল রিভিউ দেখানোর জায়গা", "গ্যালারি", "যোগাযোগ ও যাওয়ার পথ"]
      },
      images: {
        cover: "kh-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/khanafa-restaurant/",
    },
    {
      slug: "whitemind-education",
      coverType: "screenshot",
      client: "Whitemind Education — Md. A. Latif",
      title: {
        en: "A Level Mathematics Site — CAIE 9709 Pure Mathematics 3",
        bn: "এ লেভেল ম্যাথমেটিকস সাইট — CAIE 9709 পিওর ম্যাথমেটিকস ৩"
      },
      industry: { en: "Education — A Level Mathematics", bn: "শিক্ষা — এ লেভেল ম্যাথমেটিকস" },
      year: "2026",
      categories: ["education", "business-website"],
      services: {
        en: ["Education website", "13-lecture P3 video library in 4 playlists", "Syllabus walkthrough", "IGCSE & A Level coaching pages", "Facebook reels & YouTube links"],
        bn: ["শেখার ওয়েবসাইট", "৪টি প্লেলিস্টে ১৩টি P3 লেকচারের ভিডিও", "সিলেবাস ঘুরে দেখার ব্যবস্থা", "IGCSE ও এ লেভেল কোচিংয়ের পেজ", "Facebook রিলস ও YouTube ভিডিওর লিংক"]
      },
      images: {
        cover: "wm-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/whitemind-education/",
    },
    {
      slug: "hddl-website",
      coverType: "screenshot",
      client: "Hyperion Design & Development Ltd. (HDDL)",
      title: {
        en: "Premium Apartments Website for a Dhaka Developer",
        bn: "ঢাকার ডেভেলপারের প্রিমিয়াম অ্যাপার্টমেন্ট ওয়েবসাইট"
      },
      industry: { en: "Real Estate — Residential Development", bn: "রিয়েল এস্টেট — আবাসিক ফ্ল্যাট" },
      year: "2026",
      categories: ["business-website", "corporate"],
      services: {
        en: ["Real-estate website", "Apartment search (location, bedrooms, size, status)", "Project pages with photos", "Gallery & floor plans", "Enquiry via call & WhatsApp"],
        bn: ["রিয়েল এস্টেট ওয়েবসাইট", "ফ্ল্যাট খোঁজা (জায়গা, বেডরুম, সাইজ, অবস্থা)", "ছবিসহ প্রজেক্ট পেজ", "ছবি ও ফ্লোর প্ল্যান", "কল ও WhatsApp-এ জানতে চাওয়া"]
      },
      images: {
        cover: "hd-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/hddl-website/",
    },
    {
      slug: "boi-bazar-uttara",
      coverType: "screenshot",
      client: "Boi Bazar Uttara (উত্তরা বিডি বই বাজার)",
      title: {
        en: "New & Used Books Marketplace — Uttara",
        bn: "নতুন ও পুরাতন বইয়ের মার্কেটপ্লেস — উত্তরা"
      },
      industry: { en: "Books — Online Bookshop", bn: "বই — অনলাইন বইয়ের দোকান" },
      year: "2026",
      categories: ["ecom", "bilingual"],
      services: {
        en: ["Bengali book marketplace", "Category catalogue with book counts", "Multi-seller storefronts", "Search, cart & wishlist", "Discount campaigns", "Order, delivery & returns FAQ"],
        bn: ["বাংলা বইয়ের বাজার", "বইয়ের সংখ্যাসহ ধরন অনুযায়ী তালিকা", "অনেক বিক্রেতার দোকান", "খোঁজা, কার্ট ও পছন্দের তালিকা", "ছাড়ের অফার", "অর্ডার, ডেলিভারি ও ফেরত নিয়ে প্রশ্নোত্তর"]
      },
      images: {
        cover: "bb-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/boi-bazar-uttara/",
    },
    {
      slug: "ehat-bazar-bd",
      coverType: "screenshot",
      client: "eHat Bazar BD",
      title: {
        en: "Online E-commerce Platform — Baby Care, Home & Fashion",
        bn: "অনলাইন দোকান — বেবি কেয়ার, ঘরের জিনিস ও ফ্যাশন"
      },
      industry: { en: "E-commerce — General Store", bn: "অনলাইন দোকান — সব ধরনের পণ্য" },
      year: "2026",
      categories: ["ecom"],
      services: {
        en: ["E-commerce storefront", "Category catalogue", "New arrivals with discounts", "Product pages with pricing", "Order via call & WhatsApp"],
        bn: ["অনলাইন দোকান", "ধরন অনুযায়ী পণ্যের তালিকা", "ছাড়সহ নতুন পণ্য", "দামসহ পণ্যের পেজ", "কল ও WhatsApp-এ অর্ডার"]
      },
      images: {
        cover: "eb-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/ehatbazarbd/",
    },
    {
      slug: "akta-live-insights",
      coverType: "screenshot",
      client: "Akta Live Insights",
      title: {
        en: "Shopify App Site — Live Product Activity Insights",
        bn: "Shopify অ্যাপের সাইট — দোকানে কী হচ্ছে, সরাসরি দেখা যায়"
      },
      industry: { en: "SaaS — Shopify App", bn: "SaaS — Shopify অ্যাপ" },
      year: "2026",
      categories: ["business-website"],
      services: {
        en: ["SaaS marketing site", "Features & how-it-works", "Installation guide", "Privacy & FAQ", "Documentation"],
        bn: ["অ্যাপের পরিচয়ের সাইট", "সুবিধা ও কীভাবে কাজ করে", "ইনস্টল করার নিয়ম", "প্রাইভেসি ও প্রশ্নোত্তর", "ব্যবহারের নির্দেশনা"]
      },
      images: {
        cover: "ak-cover.webp",
      },
      liveUrl: "https://product-customer-view-live.fly.dev",
    },
    {
      slug: "laam",
      coverType: "screenshot",
      client: "Laam",
      title: {
        en: "Single-Product Online Store — Honey-Mixed Black Seed",
        bn: "এক পণ্যের অনলাইন দোকান — মধুময় কালোজিরা"
      },
      industry: { en: "Health Food — Single-Product E-commerce", bn: "স্বাস্থ্যকর খাবার — এক পণ্যের অনলাইন দোকান" },
      year: "2026",
      categories: ["ecom", "wordpress"],
      services: {
        en: ["Single-product landing page", "Quantity selector with discounts (500g / 1kg)", "Online order form with cash on delivery", "Free home delivery", "Trust badges: ISO, BSTI and BCSIR certification"],
        bn: ["এক পণ্যের ল্যান্ডিং পেজ", "ছাড়সহ পরিমাণ বাছাই (৫০০ গ্রাম / ১ কেজি)", "ক্যাশ অন ডেলিভারিতে অনলাইন অর্ডার", "হোম ডেলিভারি একদম ফ্রি", "আস্থার চিহ্ন: ISO, BSTI ও BCSIR সার্টিফিকেশন"]
      },
      images: {
        cover: "la-cover.webp",
      },
      liveUrl: "https://laam.bd/",
    },
    {
      slug: "nirman-architect",
      coverType: "screenshot",
      client: "Nirman Architect's & Construction Ltd",
      title: {
        en: "Architecture Firm Website — Design to Construction",
        bn: "আর্কিটেক্ট ফার্মের ওয়েবসাইট — নকশা থেকে নির্মাণ পর্যন্ত"
      },
      industry: { en: "Architecture & Construction — Uttara, Dhaka", bn: "নকশা ও নির্মাণ — উত্তরা, ঢাকা" },
      year: "2026",
      categories: ["business-website"],
      services: {
        en: ["Bilingual website — Bangla and English", "9 service pages: design, engineering, interior and more", "Work process in 8 clear steps", "Project gallery and blog", "Consultation request through WhatsApp"],
        bn: ["দুই ভাষার ওয়েবসাইট — বাংলা ও ইংরেজি", "৯টি সার্ভিসের আলাদা পেজ: নকশা, ইঞ্জিনিয়ারিং, ইন্টেরিয়রসহ", "আট ধাপে কাজের পুরো প্রক্রিয়া", "প্রজেক্টের ছবি আর ব্লগ", "WhatsApp-এ পরামর্শের অনুরোধ"]
      },
      images: {
        cover: "na-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/nirman-architect-preview/process/",
    },

  ],

  /* ── i18n dictionaries (UI + marketing copy) ─────────────────
     These are THE editable strings for every page. HTML carries the
     Bangla text inline with matching keys (no-JS fallback).      */
  i18n: {
    bn: {},
    en: {}
  }
};

/* i18n dictionary contents are merged below to keep this file readable */
(function (T) {
  T.i18n.bn = {
    /* nav + shared */
    "nav.home": "হোম", "nav.services": "সার্ভিস", "nav.work": "আমাদের কাজ",
    "nav.process": "কাজের ধাপ", "nav.wa": "WhatsApp-এ কথা বলুন",
    "hero.trustProjects": "টি প্রজেক্ট শেষ হয়েছে", "hero.trustServices": "টি সার্ভিস",
    "hero.trustBilingual": "বাংলা ও ইংরেজি — দুই ভাষায়",
    "marquee.sr": "আমাদের সার্ভিস",
    "sh.stack.eyebrow": "প্রযুক্তি", "sh.stack.title": "আমরা যা দিয়ে বানাই",
    "sh.stack.lead": "আপনার ব্যবসার জন্য যেটা ভালো হবে, আমরা সেটাই বেছে নিই।",
    "stack.web": "ওয়েবসাইট", "stack.ecom": "ই-কমার্স", "stack.apps": "অ্যাপ ও টুলস", "stack.design": "ডিজাইন",
    "sh.work.cta": "সব কাজ দেখুন",
    "svc.viewDetail": "বিস্তারিত দেখুন", "svc.collapse": "কম দেখান",
    "wp.searchPh": "প্রজেক্ট খুঁজুন — যেমন: ক্যাটালগ, রেস্টুরেন্ট…",
    "wp.searchLabel": "প্রজেক্ট খুঁজুন", "wp.showMore": "আরও দেখুন", "wp.showLess": "কম দেখান",
    "wp.noResults": "কিছু পাওয়া যায়নি — অন্য শব্দে খুঁজে দেখুন।",
    "nav.about": "আমাদের সম্পর্কে", "nav.contact": "যোগাযোগ",
    "nav.cta": "প্রজেক্ট নিয়ে কথা বলুন",
    "nav.menu": "মেনু", "nav.close": "বন্ধ করুন",
    "misc.backTop": "উপরে ফিরুন", "misc.skip": "সরাসরি লেখায় যান",
    "noscript.note": "এই অংশটি দেখতে জাভাস্ক্রিপ্ট চালু করুন। আমাদের যোগাযোগের তথ্য নিচে আছে।",

    /* hero */
    "hero.kicker": "আপনার ব্যবসার ডিজিটাল পার্টনার",
    "hero.title": "আপনার ব্যবসার জন্য এমন ওয়েবসাইট, যাতে কাস্টমার <em>আস্থা</em> পায়",
    "hero.lead": "আমরা ব্যবসার জন্য সুন্দর ও কাজের ওয়েবসাইট বানাই। সহজ ভাষায় কথা বলি, ধাপে ধাপে কাজ করি — যাতে আপনার সাইট দেখে কাস্টমার আপনার ওপর ভরসা করতে পারে।",
    "hero.cta1": "WhatsApp-এ কথা বলুন", "hero.cta2": "আমাদের কাজ দেখুন",
    "hero.m1": "ব্যবসা বুঝে কাজ করি", "hero.m2": "বাংলা ও ইংরেজি দুই ভাষায়",
    "hero.m3": "সাইট চালুর পরেও পাশে আছি", "hero.scroll": "নিচে দেখুন",

    /* trust strip */
    "trust.t1": "ব্যবসার ওয়েবসাইট", "trust.t2": "ই-কমার্স ক্যাটালগ", "trust.t3": "ওয়ার্ডপ্রেস",
    "trust.t4": "নতুন করে সাজানো", "trust.t5": "দুই ভাষার সাইট", "trust.t6": "সাইটের দেখাশোনা",
    "trust.note": "সবকিছু পরিষ্কার · লিখিত খরচের হিসাব · WhatsApp-এ সরাসরি কথা",

    /* section heads (home) */
    "sh.svc.eyebrow": "সার্ভিস", "sh.svc.title": "আপনার ব্যবসার জন্য আমরা যা যা করি",
    "sh.svc.lead": "আপনার ব্যবসার যে সমস্যাটি সমাধান করা দরকার, আমরা সেই অনুযায়ী ওয়েবসাইট তৈরি করি।",
    "sh.svc.cta": "সব সার্ভিস দেখুন",
    "sh.work.eyebrow": "আমাদের কাজ", "sh.work.title": "কাজ দেখলেই বুঝবেন",
    "sh.work.lead": "আমরা যেসব সাইট বানিয়েছি, সেগুলো নিজে ঘুরে দেখুন।",
    "sh.why.eyebrow": "কেন আমরা", "sh.why.title": "ব্যবসায়ীরা কেন আমাদের বেছে নেন",
    "sh.why.lead": "বড় বড় কথা নয় — আমরা কীভাবে কাজ করি, সেটাই আমাদের পরিচয়।",
    "sh.proc.eyebrow": "কাজের ধাপ", "sh.proc.title": "যোগাযোগের পর কী হয়?",
    "sh.proc.lead": "মাত্র ৬টি ধাপ — প্রতিটি ধাপে আপনি জানবেন কী হচ্ছে, এরপর কী হবে।",
    "sh.show.eyebrow": "নমুনা", "sh.show.title": "এক নজরে আমাদের তৈরি সাইট",
    "sh.show.caption": "আমাদের বানানো সাইটের ছবি — কম্পিউটার ও মোবাইলে কেমন দেখায়।",
    "sh.faq.eyebrow": "সাধারণ প্রশ্ন", "sh.faq.title": "ব্যবসায়ীরা যা জানতে চান",

    /* featured work labels */

    /* why us */
    "why1.t": "আগে ব্যবসা বুঝি, তারপর সাইট বানাই",
    "why1.d": "প্রথমে আপনার ব্যবসা, কাস্টমার আর লক্ষ্য বুঝি — তারপর সেই মতো সাইট বানাই। কঠিন কোনো শব্দ শিখতে হবে না।",
    "why1.s": "আগে আপনার ব্যবসার কথা শুনি, তারপর পরামর্শ দিই",
    "why2.t": "সবকিছু পরিষ্কার, খরচ লিখিতভাবে জানিয়ে দিই",
    "why2.d": "কাজ শুরুর আগেই জানবেন কী হবে, কত দিন লাগবে, কত খরচ হবে। পরে বাড়তি কোনো বিল আসবে না।",
    "why2.s": "লিখিত খরচ ও সময়ের হিসাব — আগেই দেখে নিন",
    "why3.t": "ফোনে সুন্দর দেখায়",
    "why3.d": "আপনার বেশিরভাগ কাস্টমার ফোন থেকেই আসবে। তাই প্রতিটি পেজ মোবাইলে বানিয়ে, ভালো করে দেখে তারপর দিই।",
    "why3.s": "৯ রকম ফোনের স্ক্রিনে পরীক্ষা করা",
    "why4.t": "সাইট চালুর পরেও পাশে আছি",
    "why4.d": "ওয়েবসাইট চালু হয়ে গেলেও আমাদের কাজ শেষ নয়। আপডেট, প্রশ্ন বা ছোটখাটো বদল — WhatsApp-এ একটা মেসেজ দিলেই হবে।",
    "why4.s": "পরে সাহায্য করাটাও আমাদের কাজেরই অংশ",

    /* showcase */

    /* CTA */
    "cta.title": "আসুন, আপনার ব্যবসার জন্য সুন্দর একটা ওয়েবসাইট বানাই",
    "cta.lead": "একটু কথা বললেই হবে — আপনার ব্যবসা আর লক্ষ্য জেনে পরামর্শ দেব। কথা বলা মানেই কাজ করাতে হবে, এমন নয়।",
    "cta.b1": "প্রজেক্ট নিয়ে কথা বলুন", "cta.b2": "WhatsApp-এ মেসেজ পাঠান",

    /* page heroes */
    "ph.services.title": "সার্ভিস",
    "ph.services.lead": "প্রতিটি সার্ভিস আপনার ব্যবসার একটা সমস্যার সমাধান — কী পাবেন, কেন দরকার, কী ফল পাবেন, সব পরিষ্কার করে লেখা।",
    "ph.work.title": "আমাদের কাজ",
    "ph.work.lead": "আমরা যেসব সাইট বানিয়েছি, সেগুলো নিজে ঘুরে দেখুন।",
    "ph.about.title": "আমাদের সম্পর্কে",
    "ph.about.lead": "ছোট দল, বড় যত্ন — ব্যবসা বোঝে এমন ওয়েবসাইটের সঙ্গী।",
    "ph.contact.title": "যোগাযোগ করুন",
    "ph.contact.lead": "আপনার প্রজেক্ট নিয়ে কথা বলুন — WhatsApp-এ মেসেজ, ইমেইল, বা নিচের ফর্ম। বাংলা বা ইংরেজি, যেটা আপনার সুবিধা।",

    /* services page */
    "sp.includes": "এই সার্ভিসে যা যা থাকে",
    "sp.problem": "এটি কোন সমস্যার সমাধান করে",
    "sp.outcome": "আপনার ব্যবসার কী লাভ হবে",
    "sp.detailCta": "এই সার্ভিস নিয়ে কথা বলুন",
    "sp.proc.eyebrow": "কাজের ধাপ", "sp.proc.title": "কাজের ধাপগুলো",
    "sp.proc.lead": "বড় হোক বা ছোট — প্রতিটি কাজে একই ৬টি ধাপ।",

    /* work page */
    "wp.filterAll": "সব কাজ",
    "wp.slotT": "প্রতিটি নতুন প্রজেক্টের সাথে এই তালিকা আরও বড় হচ্ছে",
    "wp.slotCta": "আপনার প্রজেক্ট শুরু করুন",


    /* about page */
    "abt1.t": "আমরা কারা",
    "abt1.d": "টপটেন একটি ডিজিটাল এজেন্সি — বাংলাদেশি ব্যবসার জন্য ওয়েবসাইট বানাই। আমরা মনে করি, ভালো ওয়েবসাইট শুধু সুন্দর নয় — এতে কাস্টমার আপনাকে বিশ্বাস করে, বিক্রি সহজ হয়, আর নিজের ব্যবসা নিয়ে গর্ব হয়।",
    "abt2.t": "আমাদের ভাবনা",
    "abt2.d": "প্রযুক্তি শুধু একটা মাধ্যম, আসল কথা ব্যবসা। কাস্টমার জানে না HTML মানে কী — সে শুধু দেখে, সাইট খুললে ব্যবসাটিকে বিশ্বাস করা যায় কি না। তাই প্রতিটি সিদ্ধান্ত নেওয়ার আগে আমরা একটাই প্রশ্ন করি: এতে ব্যবসার কী লাভ হবে?",
    "abt3.t": "ভালো ওয়েবসাইট চেনার ৪টি উপায়",
    "abt3.d1": "বিশ্বাস — প্রথম ৫ সেকেন্ডেই বোঝা যায় ব্যবসাটা সিরিয়াস কি না",
    "abt3.d2": "পরিষ্কার লেখা — যে কেউ পড়েই বুঝবে ব্যবসা কী করে, কীভাবে যোগাযোগ করবে",
    "abt3.d3": "গতি — ধীর সাইটে কাস্টমার চলে যায়, বিশেষ করে মোবাইল ইন্টারনেটে",
    "abt3.d4": "মোবাইলে ভালো দেখা — বেশিরভাগ মানুষ ফোন থেকেই সাইট দেখে",
    "abt4.t": "আমরা যেভাবে কাজ করি",
    "abt4.d": "ছোট দল, তাই প্রতিটি কাজে সরাসরি কথা হয়। মাঝখানে কেউ নেই — যিনি আপনার কথা শোনেন, তিনিই সাইট সাজান আর বানান। বড় বড় কথা নয় — ধাপে ধাপে কাজ করে দেখাই, আপনার অনুমতি নিয়ে।",
    "abt5.t": "আমরা যা মেনে চলি",
    "abt5.v1": "সততা — যা পারি না, তা করার কথা দিই না",
    "abt5.v2": "পরিষ্কার কথা — সহজ ভাষায় বলি, খরচ লিখে দিই",
    "abt5.v3": "যত্ন — ছোট ছোট বিষয়েও মনোযোগ, ছোট ভুলেও লজ্জা পাই",
    "abt5.v4": "দীর্ঘদিনের সম্পর্ক — সাইট চালু হওয়াই শেষ নয়, শুরু",

    /* contact page */
    "ct.wa.t": "WhatsApp-এ মেসেজ করুন",
    "ct.wa.d": "সবচেয়ে দ্রুত উপায়। ব্যবসার নাম আর কী দরকার, সেটুকু লিখে পাঠান — আমরা দেখে উত্তর দেব।",
    "ct.wa.b": "WhatsApp খুলুন",
    "ct.mail.t": "ইমেইল পাঠান",
    "ct.mail.d": "বিস্তারিত লিখতে চাইলে ইমেইল ভালো — কাগজপত্র, ছবি বা লিংক সাথে পাঠাতে পারবেন।",
    "ct.mail.b": "ইমেইল লিখুন",
    "ct.reply": "সাধারণত এক কাজের দিনের মধ্যে উত্তর দিই।",
    "ct.form.t": "প্রজেক্টের ফর্ম",
    "ct.form.d": "ফর্মটি পূরণ করলে আপনার তথ্য দিয়ে একটি মেসেজ তৈরি হবে — এক ক্লিকে WhatsApp বা ইমেইলে পাঠাতে পারবেন।",
    "f.name": "আপনার নাম *", "f.company": "প্রতিষ্ঠানের নাম",
    "f.email": "ইমেইল *", "f.phone": "ফোন / WhatsApp *",
    "f.service": "কোন সার্ভিস দরকার? *", "f.servicePick": "একটি বেছে নিন",
    "f.budget": "আনুমানিক বাজেট (ইচ্ছে হলে লিখুন)", "f.budgetPick": "এখনো ঠিক করিনি",
    "f.customBudget": "আপনার বাজেট লিখুন (টাকা)",
    "e.custom": "বাজেট শুধু সংখ্যায় লিখুন (টাকা)",
    "f.submitting": "মেসেজ তৈরি হচ্ছে...",
    "f.okTitle": "ধন্যবাদ!",
    "f.okMsg": "আপনার প্রজেক্টের তথ্য পৌঁছেছে। আমরা শীঘ্রই আপনার সঙ্গে যোগাযোগ করব।",
    "f.errTitle": "জমা দেওয়া যায়নি",
    "f.errMsg": "দুঃখিত! আপনার তথ্য জমা দেওয়া যায়নি। আরেকবার চেষ্টা করুন।",
    "f.message": "প্রজেক্ট সম্পর্কে লিখুন *",
    "f.msgHint": "আপনার ব্যবসা, কী দরকার, কবে চান — যতটুকু পারেন লিখুন।",
    "f.submit": "মেসেজ তৈরি করুন",
    "f.privacy": "আপনার তথ্য কোথাও জমা হয় না — মেসেজটি আপনার নিজের WhatsApp বা ইমেইল অ্যাপে তৈরি হয়, পাঠানোর আগে আপনি দেখে নিতে পারবেন।",
    "f.success.t": "মেসেজ প্রস্তুত!",
    "f.success.d": "নিচের যেকোনো একটিতে ক্লিক করে পাঠিয়ে দিন:",
    "f.success.wa": "WhatsApp-এ পাঠান", "f.success.mail": "ইমেইলে পাঠান",
    "f.success.edit": "আবার ঠিক করুন",
    "e.name": "আপনার নাম লিখুন",
    "e.email": "সঠিক ইমেইল ঠিকানা দিন",
    "e.phone": "সঠিক ফোন নম্বর দিন",
    "e.service": "একটি সার্ভিস বেছে নিন",
    "e.message": "প্রজেক্ট সম্পর্কে অন্তত কয়েক লাইন লিখুন",

    /* footer */
    "foot.nav": "মেনু", "foot.svc": "সার্ভিস", "foot.contact": "যোগাযোগ",
    "foot.email": "ইমেইল", "foot.whatsapp": "WhatsApp",
    "foot.rights": "সর্বস্বত্ব সংরক্ষিত।",
    "foot.langs": "এই সাইট বাংলা ও ইংরেজি দুই ভাষায় আছে",
    "misc.lang": "ভাষা",
    "aria.mainNav": "প্রধান মেনু",
    "aria.mobileNav": "মোবাইল মেনু",
    "wp.filterGroup": "প্রজেক্ট বাছাই",

    /* per-page <title> + meta description */
    "doc.title.home": "টপটেন — বাংলাদেশি ব্যবসার জন্য ওয়েবসাইট | ডিজিটাল এজেন্সি",
    "doc.desc.home": "টপটেন ডিজিটাল এজেন্সি — বাংলাদেশি ব্যবসার জন্য ওয়েবসাইট বানাই। ব্যবসার ওয়েবসাইট, ই-কমার্স ক্যাটালগ, ওয়ার্ডপ্রেস, সাইট নতুন করে সাজানো। বাংলা ও ইংরেজি।",
    "doc.title.services": "সার্ভিস — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.services": "ব্যবসার ওয়েবসাইট, ওয়ার্ডপ্রেস, ই-কমার্স ক্যাটালগ, সাইট নতুন করে সাজানো, দেখাশোনা, ল্যান্ডিং পেজ ও দুই ভাষার ওয়েবসাইট — কী লাভ হবে, সব বিস্তারিত লেখা আছে।",
    "doc.title.work": "আমাদের কাজ — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.work": "টপটেনের বানানো প্রজেক্ট — ই-কমার্স ক্যাটালগ, দুই ভাষার ওয়েবসাইট, ব্যবসার ওয়েবসাইট। প্রতিটি সাইট নিজে দেখুন।",
    "doc.title.about": "আমাদের সম্পর্কে — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.about": "টপটেন কীভাবে কাজ করে — ব্যবসা বোঝে এমন ওয়েবসাইটের সঙ্গী। সৎ পরামর্শ, পরিষ্কার ধাপ, ফোনের জন্য বানানো ডিজাইন।",
    "doc.title.contact": "যোগাযোগ — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.contact": "আপনার প্রজেক্ট নিয়ে কথা বলুন — WhatsApp, ইমেইল বা ফর্ম। সাধারণত এক কাজের দিনের মধ্যে উত্তর দিই।",
  };

  T.i18n.en = {
    "nav.home": "Home", "nav.services": "Services", "nav.work": "Our Work",
    "nav.process": "Process", "nav.wa": "Chat on WhatsApp",
    "hero.trustProjects": "completed projects", "hero.trustServices": "services",
    "hero.trustBilingual": "Bilingual (Bangla ↔ English)",
    "marquee.sr": "Our services",
    "sh.stack.eyebrow": "Tech Stack", "sh.stack.title": "What we build with",
    "sh.stack.lead": "Familiar, proven technology — we pick what fits your business.",
    "stack.web": "Website", "stack.ecom": "E-commerce", "stack.apps": "Apps & Tools", "stack.design": "Design",
    "sh.work.cta": "See all work",
    "svc.viewDetail": "See details", "svc.collapse": "Show less",
    "wp.searchPh": "Search projects — e.g. catalogue, restaurant…",
    "wp.searchLabel": "Search projects", "wp.showMore": "Show more", "wp.showLess": "Show less",
    "wp.noResults": "No projects found — try a different search.",
    "nav.about": "About Us", "nav.contact": "Contact",
    "nav.cta": "Discuss Your Project",
    "nav.menu": "Menu", "nav.close": "Close",
    "misc.backTop": "Back to top", "misc.skip": "Skip to content",
    "noscript.note": "This section needs JavaScript. Contact details are below.",

    "hero.kicker": "Digital partner for Bangladeshi businesses",
    "hero.title": "A website that earns your customers' <em>trust</em>",
    "hero.lead": "We design and build professional websites for business owners. We speak in plain language, work in clear steps, and build sites that make customers take your business seriously.",
    "hero.cta1": "Chat on WhatsApp", "hero.cta2": "Explore Our Work",
    "hero.m1": "Business-first approach", "hero.m2": "Bangla & English",
    "hero.m3": "Support after launch", "hero.scroll": "Scroll",

    "trust.t1": "Business Websites", "trust.t2": "E-commerce Catalogues", "trust.t3": "WordPress",
    "trust.t4": "Redesigns", "trust.t5": "Bilingual Sites", "trust.t6": "Care Plans",
    "trust.note": "Clear process · Written quotes · Direct WhatsApp contact",

    "sh.svc.eyebrow": "Services", "sh.svc.title": "What we do for your business",
    "sh.svc.lead": "Not a list of technologies — every service solves a business problem.",
    "sh.svc.cta": "See all services in detail",
    "sh.work.eyebrow": "Our Work", "sh.work.title": "Work speaks — see it yourself",
    "sh.work.lead": "Selected completed projects — visit each live site.",
    "sh.why.eyebrow": "Why Us", "sh.why.title": "Why business owners choose us",
    "sh.why.lead": "No big claims — the way we work is our identity.",
    "sh.proc.eyebrow": "Process", "sh.proc.title": "What happens after you contact us?",
    "sh.proc.lead": "Six clear steps — you always know what is happening and what comes next.",
    "sh.show.eyebrow": "Showcase", "sh.show.title": "Our builds at a glance",
    "sh.show.caption": "Screenshots from completed projects — desktop and mobile views.",
    "sh.faq.eyebrow": "FAQ", "sh.faq.title": "Questions business owners often ask",


    "why1.t": "We understand business, not just code",
    "why1.d": "We start with your business, your customers and your goals — then build the site around that. You never need to learn technical terms.",
    "why1.s": "Every consultation starts by listening to your business story",
    "why2.t": "Clear process, written quotes",
    "why2.d": "Before work begins you know what happens, how long it takes and what it costs. No hidden steps, no surprise bills.",
    "why2.s": "Written quote and timeline — verify everything before you commit",
    "why3.t": "Mobile-first design",
    "why3.d": "Your customers will arrive on phones. Every page is built and tested on real mobile screens before delivery.",
    "why3.s": "Tested across 9 different screen sizes",
    "why4.t": "We stay after launch",
    "why4.d": "Going live is not the end. Updates, questions, small changes — one WhatsApp message away.",
    "why4.s": "Support is part of how we work",


    "cta.title": "Let's build your business its best digital presence",
    "cta.lead": "One short conversation is enough — we listen to your business, your customers and your goals, then advise. No obligation.",
    "cta.b1": "Discuss Your Project", "cta.b2": "Message on WhatsApp",

    "ph.services.title": "Services",
    "ph.services.lead": "Every service solves a business problem — what you get, why it matters, and what it delivers.",
    "ph.work.title": "Our Work",
    "ph.work.lead": "Projects we have built — visit each live site.",
    "ph.about.title": "About Us",
    "ph.about.lead": "A small team with a high standard — a digital partner that understands business.",
    "ph.contact.title": "Contact",
    "ph.contact.lead": "Tell us about your project — WhatsApp, email, or the form below. Bangla or English, whatever is comfortable.",

    "sp.includes": "What this service includes",
    "sp.problem": "The problem it solves",
    "sp.outcome": "Business benefit",
    "sp.detailCta": "Discuss this service",
    "sp.proc.eyebrow": "Process", "sp.proc.title": "How the work runs",
    "sp.proc.lead": "The same six-step process on every project — big or small.",

    "wp.filterAll": "All Work",
    "wp.slotT": "This portfolio grows with every project",
    "wp.slotCta": "Start your project",


    "abt1.t": "Who we are",
    "abt1.d": "TopTen is a digital agency building professional websites for Bangladeshi businesses. We believe a good website is not just beautiful — it earns customer trust, makes selling easier, and makes the owner proud.",
    "abt2.t": "Our philosophy",
    "abt2.d": "Technology is the tool, not the point. A customer does not know what HTML means — what they can tell is whether the business looks trustworthy the moment the site opens. Every decision we make passes one test: what does this do for the business?",
    "abt3.t": "Four measures of a good website",
    "abt3.d1": "Trust — within five seconds a visitor decides whether the business is serious",
    "abt3.d2": "Clarity — anyone can understand what the business does and how to get in touch",
    "abt3.d3": "Speed — slow sites lose customers, especially on mobile internet",
    "abt3.d4": "Mobile experience — most visitors arrive from a phone",
    "abt4.t": "How we work",
    "abt4.d": "A small, focused team with direct communication on every project. No department ping-pong in between: the person who listens to you is the person who designs and builds. No grand promises — we show the work, step by step, with your approval at each stage.",
    "abt5.t": "Our principles",
    "abt5.v1": "Honesty — we do not promise what we cannot do",
    "abt5.v2": "Clarity — plain language, written quotes",
    "abt5.v3": "Care — attention to detail, ashamed of small errors",
    "abt5.v4": "Long-term relationships — launch is a beginning, not an end",

    "ct.wa.t": "Message on WhatsApp",
    "ct.wa.d": "The fastest way. Send your business name and what you need — we read and reply.",
    "ct.wa.b": "Open WhatsApp",
    "ct.mail.t": "Send an email",
    "ct.mail.d": "Prefer writing in detail? Email works — attach documents, photos or links.",
    "ct.mail.b": "Compose email",
    "ct.reply": "We usually reply within one working day.",
    "ct.form.t": "Project inquiry form",
    "ct.form.d": "Fill in the form and we prepare a ready-made message from your answers — send it in one click via WhatsApp or email.",
    "f.name": "Your name *", "f.company": "Company name",
    "f.email": "Email *", "f.phone": "Phone / WhatsApp *",
    "f.service": "Which service do you need? *", "f.servicePick": "Choose one",
    "f.budget": "Estimated budget (optional)", "f.budgetPick": "Not decided yet",
    "f.customBudget": "Enter your custom budget (BDT)",
    "e.custom": "Please enter the custom budget as a number (BDT)",
    "f.submitting": "Submitting...",
    "f.okTitle": "Thank you!",
    "f.okMsg": "Your project details have been submitted successfully. We will get back to you shortly.",
    "f.errTitle": "Submission failed",
    "f.errMsg": "Sorry! Your information could not be submitted. Please try again.",
    "f.message": "About your project *",
    "f.msgHint": "Your business, what you need, and when — as much detail as you can.",
    "f.submit": "Prepare my message",
    "f.privacy": "Nothing is stored on any server — the message is composed in your own WhatsApp/email app, and you review it before sending.",
    "f.success.t": "Your message is ready!",
    "f.success.d": "Send it with either button below:",
    "f.success.wa": "Send via WhatsApp", "f.success.mail": "Send via email",
    "f.success.edit": "Edit again",
    "e.name": "Please enter your name",
    "e.email": "Please enter a valid email address",
    "e.phone": "Please enter a valid phone number",
    "e.service": "Please choose a service",
    "e.message": "Please write at least a few lines about your project",

    "foot.nav": "Navigation", "foot.svc": "Services", "foot.contact": "Contact",
    "foot.email": "Email", "foot.whatsapp": "WhatsApp",
    "foot.rights": "All rights reserved.",
    "foot.langs": "This site is available in Bangla and English",
    "misc.lang": "Language",
    "aria.mainNav": "Main navigation",
    "aria.mobileNav": "Mobile navigation",
    "wp.filterGroup": "Filter projects",

    "doc.title.home": "TopTen — Professional Websites for Bangladeshi Businesses | Digital Agency",
    "doc.desc.home": "TopTen digital agency — professional website design & development for Bangladeshi businesses. Business websites, e-commerce catalogues, WordPress, redesigns. Bangla & English.",
    "doc.title.services": "Services — TopTen Digital Agency",
    "doc.desc.services": "Business websites, WordPress, e-commerce catalogues, redesign, maintenance, landing pages and bilingual sites — explained by business benefit.",
    "doc.title.work": "Our Work — TopTen Digital Agency",
    "doc.desc.work": "Completed projects by TopTen — e-commerce catalogues, bilingual websites, business websites. Visit each live site.",
    "doc.title.about": "About Us — TopTen Digital Agency",
    "doc.desc.about": "TopTen's philosophy and working method — a digital partner that understands business. Honest advice, clear process, mobile-first design.",
    "doc.title.contact": "Contact — TopTen Digital Agency",
    "doc.desc.contact": "Discuss your project — WhatsApp, email or the inquiry form. We usually reply within one working day.",
  };
})(window.TOPTEN);

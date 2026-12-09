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
      bn: "বাংলাদেশি ব্যবসার জন্য ডিজিটাল এজেন্সি। আমরা প্রফেশনাল ওয়েবসাইট ডিজাইন ও তৈরি করি — যা বাংলা ও ইংরেজি দুই ভাষাতেই কাস্টমারের আস্থা অর্জন করে।"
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
    { id: "healthcare",       label: { en: "Healthcare", bn: "হেলথকেয়ার" } },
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
      title: { en: "Professional Business Websites", bn: "প্রফেশনাল বিজনেস ওয়েবসাইট" },
      tagline: {
        en: "A complete online presence that makes your business look established and trustworthy from the first visit.",
        bn: "সম্পূর্ণ অনলাইন উপস্থিতি — প্রথম ভিজিটেই আপনার ব্যবসাকে প্রতিষ্ঠিত ও বিশ্বাসযোগ্য দেখায়।"
      },
      problem: {
        en: "Customers check a business online before they call. Without a proper website, you are invisible to them — or worse, an outdated page makes a good business look unreliable.",
        bn: "কাস্টমাররা কল করার আগে অনলাইনে ব্যবসা যাচাই করে। ঠিকমতো ওয়েবসাইট না থাকলে আপনি তাদের কাছে অদৃশ্য — আবার পুরনো পেজ থাকলে ভালো ব্যবসাও অবিশ্বস্ত মনে হয়।"
      },
      includes: {
        en: ["Home, about, services and contact pages", "Mobile-friendly design that works on any phone", "Bangla and/or English content", "WhatsApp and call buttons", "Google search setup (SEO basics)"],
        bn: ["হোম, আবাউট, সার্ভিস ও কন্টাক্ট পেজ", "যেকোনো ফোনে কাজ করে এমন মোবাইল-ফ্রেন্ডলি ডিজাইন", "বাংলা এবং/অথবা ইংরেজি কনটেন্ট", "WhatsApp ও কল বাটন", "গুগল সার্চ সেটআপ (SEO বেসিক)"]
      },
      outcome: {
        en: "Your business becomes easy to find, easy to trust, and easy to contact — customers can check you anytime, even when you sleep.",
        bn: "আপনার ব্যবসা খুঁজে পাওয়া সহজ, বিশ্বাস করা সহজ, যোগাযোগ করা সহজ — আপনি ঘুমালেও কাস্টমার আপনাকে যাচাই করতে পারবে।"
      }
    },
    {
      id: "wordpress",
      icon: "layout",
      title: { en: "WordPress Website Design & Development", bn: "ওয়ার্ডপ্রেস ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট" },
      tagline: {
        en: "The world's most popular platform — you can update text and photos yourself after launch.",
        bn: "বিশ্বের সবচেয়ে জনপ্রিয় প্ল্যাটফর্ম — লঞ্চের পর নিজেই লেখা ও ছবি বদলাতে পারবেন।"
      },
      problem: {
        en: "Many business owners want a site they can update without calling a developer every time — but self-made WordPress sites often look broken and slow.",
        bn: "অনেক ব্যবসায়ী চান এমন সাইট যা প্রতিবার ডেভেলপারকে না ডেকে নিজেই আপডেট করা যায় — কিন্তু নিজে বানানো ওয়ার্ডপ্রেস সাইট প্রায়ই ভাঙা ও ধীরগতির দেখায়।"
      },
      includes: {
        en: ["Professionally designed, custom look", "Easy admin panel in your language", "Training so you can update it yourself", "Only trusted, maintained plugins", "Security and backup setup"],
        bn: ["প্রফেশনাল কাস্টম ডিজাইন", "আপনার ভাষায় সহজ অ্যাডমিন প্যানেল", "নিজে আপডেট করার জন্য ট্রেনিং", "শুধু বিশ্বস্ত ও রক্ষণাবেক্ষিত প্লাগইন", "সিকিউরিটি ও ব্যাকআপ সেটআপ"]
      },
      outcome: {
        en: "A site that looks professionally made, but that you control — change offers, photos and news anytime without extra cost.",
        bn: "প্রফেশনাল ছোঁয়ার সাইট, কিন্তু নিয়ন্ত্রণ আপনার হাতে — অফার, ছবি, খবর যখন চান বদলান, অতিরিক্ত খরচ ছাড়াই।"
      }
    },
    {
      id: "ecom",
      icon: "bag",
      title: { en: "E-commerce & Online Catalogues", bn: "ই-কমার্স ও অনলাইন ক্যাটালগ" },
      tagline: {
        en: "Show your full product range online, take orders through the site or straight to WhatsApp.",
        bn: "পুরো প্রোডাক্ট রেঞ্জ অনলাইনে দেখান, অর্ডার নিন সাইটেই বা সরাসরি WhatsApp-এ।"
      },
      problem: {
        en: "A shop is limited to the people who walk past it. Photos scattered across a Facebook page are hard to browse and easy to lose.",
        bn: "দোকান শুধু সামনে হেঁটে আসা মানুষ পর্যন্ত সীমাবদ্ধ। ফেসবুক পেজে ছড়িয়ে থাকা ছবি খোঁজা কঠিন, হারিয়েও যায় সহজেই।"
      },
      includes: {
        en: ["Organised product catalogue with prices", "Product categories and search", "Order or enquiry flow (cart / WhatsApp order)", "Delivery information pages", "Easy product updates"],
        bn: ["দামসহ গোছানো প্রোডাক্ট ক্যাটালগ", "ক্যাটাগরি ও সার্চ সুবিধা", "অর্ডার বা এনকোয়ারি ফ্লো (কার্ট / WhatsApp অর্ডার)", "ডেলিভারি তথ্য পেজ", "সহজে প্রোডাক্ট আপডেট"]
      },
      outcome: {
        en: "Customers browse your full range day and night, share product links, and order without visiting the shop.",
        bn: "কাস্টমার দিন-রাত পুরো কালেকশন দেখতে পারবে, প্রোডাক্ট লিংক শেয়ার করবে, দোকানে না এসেই অর্ডার করবে।"
      }
    },
    {
      id: "redesign",
      icon: "refresh",
      title: { en: "Website Redesign & Modernization", bn: "ওয়েবসাইট রিডিজাইন ও মডার্নাইজেশন" },
      tagline: {
        en: "Turn an old, slow or broken website into a modern one — without losing your content or Google ranking.",
        bn: "পুরনো, ধীর বা ভাঙা ওয়েবসাইটকে আধুনিক রূপে বদলান — কনটেন্ট বা গুগল র‍্যাংকিং হারানো ছাড়াই।"
      },
      problem: {
        en: "A website built years ago quietly drives customers away: tiny text, broken links, slow loading on mobile. Visitors leave within seconds.",
        bn: "বছর আগের বানানো ওয়েবসাইট চুপচাপ কাস্টমার ঠেলে দূরে সরায়: ছোট লেখা, ভাঙা লিংক, মোবাইলে ধীরগতি। ভিজিটর কয়েক সেকেন্ডেই চলে যায়।"
      },
      includes: {
        en: ["Full design refresh in your brand's look", "Mobile-first rebuild", "Content migration without losing pages", "Speed optimization", "Google ranking protection (redirects, SEO)"],
        bn: ["আপনার ব্র্যান্ডের লুকে সম্পূর্ণ ডিজাইন রিফ্রেশ", "মোবাইল-ফার্স্ট রিবিল্ড", "পেজ হারানো ছাড়া কনটেন্ট মাইগ্রেশন", "স্পিড অপটিমাইজেশন", "গুগল র‍্যাংকিং সুরক্ষা (রিডাইরেক্ট, SEO)"]
      },
      outcome: {
        en: "The same business, a completely different first impression — visitors stay longer and contact you more.",
        bn: "একই ব্যবসা, সম্পূর্ণ ভিন্ন প্রথম ইমপ্রেশন — ভিজিটর বেশি সময় থাকবে, যোগাযোগ বাড়বে।"
      }
    },
    {
      id: "care",
      icon: "shield",
      title: { en: "Maintenance & Ongoing Care", bn: "মেইনটেন্যান্স ও নিয়মিত যত্ন" },
      tagline: {
        en: "Updates, backups, security and small changes — your website stays healthy month after month.",
        bn: "আপডেট, ব্যাকআপ, সিকিউরিটি ও ছোট ছোট বদল — মাসের পর মাস আপনার সাইট সুস্থ থাকে।"
      },
      problem: {
        en: "Websites are not one-time work: plugins age, content gets old, small errors appear. An abandoned site slowly breaks and loses customer trust.",
        bn: "ওয়েবসাইট একবারের কাজ নয়: প্লাগইন পুরনো হয়, কনটেন্ট বাসি হয়, ছোট ছোট সমস্যা আসে। অবহেলিত সাইট ধীরে ধীরে ভেঙে পড়ে, কাস্টমারের আস্থা হারায়।"
      },
      includes: {
        en: ["Regular updates and security checks", "Automatic backups", "Content and photo changes on request", "Uptime monitoring", "Priority help over WhatsApp"],
        bn: ["নিয়মিত আপডেট ও সিকিউরিটি চেক", "অটোমেটিক ব্যাকআপ", "প্রয়োজনে লেখা ও ছবি বদল", "আপটাইম মনিটরিং", "WhatsApp-এ প্রায়োরিটি সাপোর্ট"]
      },
      outcome: {
        en: "You never have to think about the technical side — your site just keeps working, and help is one message away.",
        bn: "টেকনিক্যাল দিক নিয়ে আর ভাবতে হবে না — সাইট কাজ করে যাবে, সাহায্যের জন্য একটা মেসেজই যথেষ্ট।"
      }
    },
    {
      id: "landing",
      icon: "rocket",
      title: { en: "Landing Pages & Campaign Websites", bn: "ল্যান্ডিং পেজ ও ক্যাম্পেইন ওয়েবসাইট" },
      tagline: {
        en: "One focused page for one goal — a new product, an offer, or an ad campaign that needs to convert.",
        bn: "এক লক্ষ্যের জন্য এক ফোকাসড পেজ — নতুন প্রোডাক্ট, অফার, বা কনভার্ট করতে হবে এমন অ্যাড ক্যাম্পেইন।"
      },
      problem: {
        en: "Sending ad traffic to a crowded homepage wastes money. Visitors get confused and leave without acting.",
        bn: "অ্যাডের ভিজিটরকে ব্যস্ত হোমপেজে পাঠালে টাকা নষ্ট হয়। ভিজিটর গোলমাল হয়ে কিছু না করেই চলে যায়।"
      },
      includes: {
        en: ["Single-goal page structure", "Clear call-to-action (call, WhatsApp, order)", "Fast load even on slow connections", "Facebook/Google ad-friendly setup", "Simple enquiry form"],
        bn: ["এক-লক্ষ্যের পেজ স্ট্রাকচার", "স্পষ্ট কল-টু-অ্যাকশন (কল, WhatsApp, অর্ডার)", "ধীর ইন্টারনেটেও দ্রুত লোড", "Facebook/Google অ্যাড-ফ্রেন্ডলি সেটআপ", "সহজ এনকোয়ারি ফর্ম"]
      },
      outcome: {
        en: "Every taka of your campaign budget works harder — more of the visitors you paid for actually contact you.",
        bn: "ক্যাম্পেইনের প্রতিটি টাকা পুরো কাজ করবে — যে ভিজিটরদের জন্য টাকা দিয়েছেন, তাদের বেশিরভাগই যোগাযোগ করবে।"
      }
    },
    {
      id: "bilingual",
      icon: "lang",
      title: { en: "Bilingual Websites (Bangla ↔ English)", bn: "দ্বিভাষিক ওয়েবসাইট (বাংলা ↔ ইংরেজি)" },
      tagline: {
        en: "Proper Bangla that renders beautifully — not broken text — with a one-click switch to English.",
        bn: "সুন্দরভাবে রেন্ডার হওয়া নিখুঁত বাংলা — ভাঙা লেখা নয় — এক ক্লিকে ইংরেজি।"
      },
      problem: {
        en: "Most local sites either show broken Bangla characters or English-only pages that ordinary customers can't fully read. Both lose trust.",
        bn: "বেশিরভাগ লোকাল সাইট হয় ভাঙা বাংলা দেখায়, নয়তো শুধু-ইংরেজি পেজ যা সাধারণ কাস্টমার পুরোপুরি পড়তে পারে না। দুটোই আস্থা নষ্ট করে।"
      },
      includes: {
        en: ["Professional Bangla webfonts", "Full Bangla + English versions of every page", "One-click language switch, remembered per visitor", "Correct Bangla reading comfort (line height, size)", "Search-friendly in both languages"],
        bn: ["প্রফেশনাল বাংলা ওয়েবফন্ট", "প্রতিটি পেজের পূর্ণ বাংলা + ইংরেজি ভার্সন", "এক ক্লিকে ভাষা বদল, ভিজিটর মনে রাখে", "বাংলা পড়ার আরাম (লাইন হাইট, সাইজ)", "দুই ভাষাতেই সার্চ-ফ্রেন্ডলি"]
      },
      outcome: {
        en: "Every customer reads comfortably in their own language — and a bilingual site itself shows how seriously you take your business.",
        bn: "প্রতিটি কাস্টমার নিজের ভাষায় আরামে পড়তে পারবে — আর দ্বিভাষিক সাইট নিজেই দেখায় আপনি ব্যবসাকে কত গুরুত্ব দেন।"
      }
    }
  ],

  /* ── Process (6 steps) ─────────────────────────────────────── */
  process: [
    {
      title: { en: "Discovery & Consultation", bn: "ডিসকভারি ও পরামর্শ" },
      desc: {
        en: "We talk about your business, your customers and your goals — in plain language, over a call, WhatsApp or in person. No technical words needed.",
        bn: "আপনার ব্যবসা, কাস্টমার আর লক্ষ্য নিয়ে কথা বলি — সাধারণ ভাষায়, কল, WhatsApp বা সরাসরি দেখা করে। টেকনিক্যাল শব্দ লাগবে না।"
      }
    },
    {
      title: { en: "Planning & Clear Quote", bn: "প্ল্যানিং ও স্পষ্ট কোটেশন" },
      desc: {
        en: "We plan the pages and features your business actually needs, then give you a written quote — so you know the full cost before anything starts.",
        bn: "আপনার ব্যবসার সত্যিই যা দরকার তা প্ল্যান করি, তারপর লিখিত কোটেশন দিই — কাজ শুরুর আগেই পুরো খরচ জেনে নিন।"
      }
    },
    {
      title: { en: "Design & Development", bn: "ডিজাইন ও ডেভেলপমেন্ট" },
      desc: {
        en: "We design the look and build the site, checking with you at each stage — you see progress, not surprises at the end.",
        bn: "লুক ডিজাইন করি, সাইট তৈরি করি — প্রতিটি ধাপে আপনার সাথে যাচাই করে। শেষে চমক নয়, ধাপে ধাপে অগ্রগতি দেখেন।"
      }
    },
    {
      title: { en: "Review & Refinement", bn: "রিভিউ ও সংশোধন" },
      desc: {
        en: "You test the site on your own phone. We fix everything you flag — text, colours, photos — until it feels right for your business.",
        bn: "আপনি নিজের ফোনে সাইট চেক করেন। আপনার চিহ্নিত প্রতিটি বিষয় — লেখা, রং, ছবি — ঠিক করি, যতক্ষণ না ব্যবসার জন্য ঠিক লাগে।"
      }
    },
    {
      title: { en: "Launch & Handover", bn: "লঞ্চ ও হ্যান্ডওভার" },
      desc: {
        en: "We publish the site on your domain, connect Google, and show you (or your staff) how everything works — you own it fully.",
        bn: "আপনার ডোমেইনে সাইট প্রকাশ করি, গুগল কানেক্ট করি, আর দেখিয়ে দিই সব কীভাবে কাজ করে — পুরো মালিকানা আপনার।"
      }
    },
    {
      title: { en: "Ongoing Support", bn: "নিয়মিত সাপোর্ট" },
      desc: {
        en: "After launch we stay reachable on WhatsApp — for updates, questions or a care plan, whenever you need us.",
        bn: "লঞ্চের পরও WhatsApp-এ পৌঁছানো যায় — আপডেট, প্রশ্ন বা কেয়ার প্ল্যানের জন্য, যখনই দরকার।"
      }
    }
  ],

  /* ── FAQ (8) ───────────────────────────────────────────────── */
  faq: [
    {
      q: { en: "What types of businesses do you work with?", bn: "কোন কোন ধরনের ব্যবসার সাথে কাজ করেন?" },
      a: {
        en: "Shops, clinics, manufacturers, service companies, schools, restaurants, exporters — any Bangladeshi business that needs a professional online presence, from first website to full redesign.",
        bn: "দোকান, ক্লিনিক, কারখানা, সার্ভিস কোম্পানি, স্কুল, রেস্টুরেন্ট, রপ্তানিকারক — যেকোনো বাংলাদেশি ব্যবসা যার প্রফেশনাল অনলাইন উপস্থিতি দরকার; প্রথম ওয়েবসাইট থেকে সম্পূর্ণ রিডিজাইন পর্যন্ত।"
      }
    },
    {
      q: { en: "How does the project process work?", bn: "প্রজেক্টের প্রক্রিয়া কীভাবে চলে?" },
      a: {
        en: "Six clear steps: consultation → planning with a written quote → design & development → your review → launch → ongoing support. You always know what stage we are at and what happens next.",
        bn: "৬টি স্পষ্ট ধাপ: পরামর্শ → লিখিত কোটেশনসহ প্ল্যানিং → ডিজাইন ও ডেভেলপমেন্ট → আপনার রিভিউ → লঞ্চ → নিয়মিত সাপোর্ট। কোন ধাপে আছি এবং পরের ধাপে কী হবে সবসময় জানবেন।"
      }
    },
    {
      q: { en: "How long does a website project take?", bn: "একটি ওয়েবসাইট প্রজেক্টে কত সময় লাগে?" },
      a: {
        en: "It depends on the size — a focused business website is usually faster than a full e-commerce catalogue. After the consultation you get a written timeline with the quote, so there are no surprises.",
        bn: "সাইটের আকারের উপর নির্ভর করে — সাধারণ বিজনেস ওয়েবসাইট সাধারণত পূর্ণ ই-কমার্স ক্যাটালগের চেয়ে দ্রুত হয়। পরামর্শের পরই কোটেশনের সাথে লিখিত টাইমলাইন পাবেন, তাই চমক থাকবে না।"
      }
    },
    {
      q: { en: "What information do you need from me?", bn: "আমার কাছ থেকে কী কী তথ্য লাগবে?" },
      a: {
        en: "Your business details, services or products, photos if you have them, and your logo if one exists. If something is missing, we help you create it — you won't be left to figure it out alone.",
        bn: "ব্যবসার তথ্য, সার্ভিস বা প্রোডাক্টের তালিকা, থাকলে ছবি, আর থাকলে লোগো। কিছু না থাকলে বানাতে সাহায্য করি — একা ভাবতে হবে না।"
      }
    },
    {
      q: { en: "Do you provide maintenance after launch?", bn: "লঞ্চের পর কি মেইনটেন্যান্স দেন?" },
      a: {
        en: "Yes — support after launch is part of how we work. We stay reachable on WhatsApp, and for ongoing care there are simple monthly care arrangements.",
        bn: "হ্যাঁ — লঞ্চের পরের সাপোর্ট আমাদের কর্মপদ্ধতিরই অংশ। WhatsApp-এ পৌঁছানো যায়, আর নিয়মিত যত্নের জন্য সহজ মাসিক কেয়ার ব্যবস্থা আছে।"
      }
    },
    {
      q: { en: "Can you redesign my existing website?", bn: "আমার থাকা ওয়েবসাইট রিডিজাইন করতে পারবেন?" },
      a: {
        en: "Yes. We keep your content, domain and Google ranking safe while giving the site a completely new, mobile-friendly design.",
        bn: "হ্যাঁ। আপনার কনটেন্ট, ডোমেইন ও গুগল র‍্যাংকিং সুরক্ষিত রেখে সাইটকে সম্পূর্ণ নতুন, মোবাইল-ফ্রেন্ডলি ডিজাইন দিই।"
      }
    },
    {
      q: { en: "Will the website work well on mobile?", bn: "ওয়েবসাইট কি মোবাইলে ভালো কাজ করবে?" },
      a: {
        en: "That is the first thing we design for. Most of your customers will visit from a phone, so every page is built and tested on real mobile screens before launch.",
        bn: "এটাই আমরা প্রথমে ডিজাইন করি। আপনার বেশিরভাগ কাস্টমার ফোন থেকেই আসবে, তাই প্রতিটি পেজ লঞ্চের আগে আসল মোবাইল স্ক্রিনে বানিয়ে ও পরীক্ষা করে দেখি।"
      }
    },
    {
      q: { en: "How can I discuss my project?", bn: "আমার প্রজেক্ট নিয়ে কীভাবে কথা বলব?" },
      a: {
        en: "Message us on WhatsApp or send an email — in Bangla or English, whatever is comfortable. We reply and set up a short conversation about your business.",
        bn: "WhatsApp-এ মেসেজ দিন বা ইমেইল পাঠান — বাংলা বা ইংরেজি, যেটুকু আরামদায়ক। আমরা উত্তর দিয়ে আপনার ব্যবসা নিয়ে ছোট্ট কথোপকথনের সময় ঠিক করি।"
      }
    }
  ],

  /* ── Projects (2 real builds — honesty policy: spec §2) ────── */
  projects: [
    {
      slug: "dhaka-piles-care",
      coverType: "screenshot",
      client: "Dhaka Piles Care Center",
      title: {
        en: "Bilingual Clinic Website for a Dhaka Healthcare Center",
        bn: "ঢাকার একটি হেলথকেয়ার সেন্টারের জন্য দ্বিভাষিক ক্লিনিক ওয়েবসাইট"
      },
      industry: { en: "Healthcare — Specialized Clinic", bn: "হেলথকেয়ার — স্পেশালাইজড ক্লিনিক" },
      year: "2026",
      categories: ["business-website", "healthcare", "bilingual"],
      services: {
        en: ["Bilingual website (Bangla-first)", "Appointment enquiry flow", "Treatment & doctor pages", "Health education blog", "Gallery", "SEO setup"],
        bn: ["দ্বিভাষিক ওয়েবসাইট (বাংলা-ফার্স্ট)", "অ্যাপয়েন্টমেন্ট এনকোয়ারি ফ্লো", "চিকিৎসা ও ডাক্তার পেজ", "স্বাস্থ্য শিক্ষামূলক ব্লগ", "গ্যালারি", "SEO সেটআপ"]
      },
      summary: {
        en: "A Bangla-first clinic website with a full English version — patients find treatments and doctors in their own language and request appointments through a simple enquiry flow.",
        bn: "বাংলা-ফার্স্ট ক্লিনিক ওয়েবসাইট, সাথে পূর্ণ ইংরেজি ভার্সন — রোগীরা নিজের ভাষায় চিকিৎসা ও ডাক্তার খুঁজে পান এবং সহজ এনকোয়ারি ফ্লোতে অ্যাপয়েন্টমেন্ট চাইতে পারেন।"
      },
      challenge: {
        en: "The clinic's online presence gave patients almost nothing to work with: treatment information scattered and hard to read, no way to request an appointment online, and no trustworthy content for families researching a sensitive health topic. The clinic needed patients to arrive already informed and confident.",
        bn: "ক্লিনিকের অনলাইন উপস্থিতি রোগীদের প্রায় কিছুই দিত না: চিকিৎসার তথ্য ছড়িয়ে ছিটিয়ে ও পড়তে কঠিন, অনলাইনে অ্যাপয়েন্টমেন্ট চাওয়ার কোনো রাস্তা নেই, আর সংবেদনশীল স্বাস্থ্যবিষয়ে পরিবারের যাচাইয়ের জন্য কোনো বিশ্বাসযোগ্য কনটেন্ট নেই। চাইছিলেন এমন রোগী, যারা তথ্য জেনে ও আত্মবিশ্বাস নিয়ে আসবেন।"
      },
      approach: {
        en: "We built the site Bangla-first with a one-click English switch, organized treatments and doctors into clear pages, and placed a persistent appointment rail on every screen. Content follows a verified-facts-only policy — nothing published without the clinic's own information. A health education blog answers the questions patients actually search for, and performance was tuned so pages load fast on everyday Bangladeshi mobile connections.",
        bn: "আমরা সাইটটি বানিয়েছি বাংলা-ফার্স্ট, এক ক্লিকে ইংরেজি সুইচসহ। চিকিৎসা ও ডাক্তারদের সাজিয়ে স্পষ্ট পেজে, প্রতিটি স্ক্রিনে অ্যাপয়েন্টমেন্ট রেল রেখেছি। কনটেন্টে শুধুই যাচাইকৃত তথ্য — ক্লিনিকের নিজস্ব তথ্য ছাড়া কিছুই প্রকাশ নয়। স্বাস্থ্য শিক্ষামূলক ব্লগ রোগীদের সত্যিকারের প্রশ্নগুলোর উত্তর দেয়, আর পারফরম্যান্স টিউন করা হয়েছে যেন দৈনন্দিন বাংলাদেশি মোবাইল ইন্টারনেটেও পেজ দ্রুত লোড হয়।"
      },
      deliverables: {
        en: ["14-page bilingual website (Bangla default + English)", "Dedicated pages for each treatment and doctor", "Appointment enquiry flow composing a ready message", "Health education blog with 12+ articles", "Treatment photo gallery", "Mobile-first responsive design", "SEO setup with Bangla + English metadata", "Performance-optimized pages for 3G/4G conditions"],
        bn: ["১৪ পেজের দ্বিভাষিক ওয়েবসাইট (বাংলা ডিফল্ট + ইংরেজি)", "প্রতিটি চিকিৎসা ও ডাক্তারের জন্য আলাদা পেজ", "রেডি মেসেজ তৈরি করে দেওয়া অ্যাপয়েন্টমেন্ট এনকোয়ারি ফ্লো", "১২+ আর্টিকেলের স্বাস্থ্য শিক্ষামূলক ব্লগ", "চিকিৎসার ছবির গ্যালারি", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন", "বাংলা + ইংরেজি মেটাডেটাসহ SEO সেটআপ", "৩G/৪G অবস্থার জন্য অপটিমাইজড পেজ"]
      },
      images: {
        cover: "pc-cover.webp",
        desktop: ["pc-hero.webp", "pc-gallery.webp", "pc-doctors.webp"],
        mobile: ["pc-mobile.webp"]
      },
      liveUrl: "",
      note: {
        en: "Client demo project — a full walkthrough is available on request.",
        bn: "ক্লায়েন্ট ডেমো প্রজেক্ট — অনুরোধে সম্পূর্ণ ওয়াকথ্রু দেখানো হয়।"
      }
    },
    {
      slug: "design-decor",
      coverType: "screenshot",
      client: "Design & Decor",
      title: {
        en: "Website for a Design-Build Firm — Interiors, Exteriors & Product Catalogue",
        bn: "ডিজাইন-বিল্ড ফার্মের ওয়েবসাইট — ইন্টেরিয়র, এক্সটেরিয়র ও প্রোডাক্ট ক্যাটালগ"
      },
      industry: { en: "Architecture, Interior & Landscape — Design-Build", bn: "আর্কিটেকচার, ইন্টেরিয়র ও ল্যান্ডস্কেপ — ডিজাইন-বিল্ড" },
      year: "2026",
      categories: ["business-website", "ecom"],
      services: {
        en: ["Design-build services: interior, architectural, landscape", "E-commerce style catalogue", "Product pages with pricing tiers", "Shopping cart & enquiry flow", "Delivery project album", "Mobile shop experience", "SEO setup"],
        bn: ["ডিজাইন-বিল্ড সার্ভিস: ইন্টেরিয়র, আর্কিটেকচারাল, ল্যান্ডস্কেপ", "ই-কমার্স স্টাইল ক্যাটালগ", "প্রাইসিং টিয়ারসহ প্রোডাক্ট পেজ", "শপিং কার্ট ও এনকোয়ারি ফ্লো", "ডেলিভারি প্রজেক্ট অ্যালবাম", "মোবাইল শপ এক্সপেরিয়েন্স", "SEO সেটআপ"]
      },
      summary: {
        en: "A website for a Dhaka design-build firm with 10+ years of experience and 15+ professionals — interior, architectural and landscape design with in-house manufacturing — plus a 25-product online catalogue with Standard/Premium/Luxury pricing tiers and a 360-item delivery album.",
        bn: "ঢাকার ডিজাইন-বিল্ড ফার্মের ওয়েবসাইট — ১০+ বছরের অভিজ্ঞতা, ১৫+ প্রফেশনাল; ইন-হাউস ম্যানুফ্যাকচারিংসহ ইন্টেরিয়র, আর্কিটেকচারাল ও ল্যান্ডস্কেপ ডিজাইন — সাথে স্ট্যান্ডার্ড/প্রিমিয়াম/লাক্সারি প্রাইসিং টিয়ারের ২৫ প্রোডাক্টের অনলাইন ক্যাটালগ আর ৩৬০ আইটেমের ডেলিভারি অ্যালবাম।"
      },
      challenge: {
        en: "The firm designs and builds whole spaces — homes, offices, showrooms, landscapes — but its entire product range lived in a printed catalogue and a busy Facebook page. Customers could not compare models or prices on their own, staff answered the same questions daily, and there was no way to send a customer a direct link to a specific product or a design package.",
        bn: "ফার্মটি পুরো স্পেস ডিজাইন ও নির্মাণ করে — বাড়ি, অফিস, শোরুম, ল্যান্ডস্কেপ — কিন্তু পুরো প্রোডাক্ট রেঞ্জ ছিল ছাপা ক্যাটালগ আর ব্যস্ত ফেসবুক পেজে। কাস্টমার নিজে মডেল বা দাম তুলনা করতে পারত না, স্টাফরা প্রতিদিন একই প্রশ্নের উত্তর দিত, আর নির্দিষ্ট প্রোডাক্ট বা ডিজাইন প্যাকেজের সরাসরি লিংক পাঠানোর কোনো উপায় ছিল না।"
      },
      approach: {
        en: "We present the firm first — four disciplines (interior, architectural, exterior, landscape), 10+ years, a 15+ team of architects and engineers, and in-house manufacturing in Mirpur and Badda — then transcribed the full 29-page catalogue into a structured online shop: every product with photos, dimensions and its three pricing tiers. Categories and search make browsing easy on a phone, the cart turns interest into a composed enquiry, and a delivery album of 360 real project photos doubles as proof of work. Prices tell visitors to confirm final quotes with the company — honest e-commerce for a made-to-order business.",
        bn: "আমরা প্রথমে ফার্মটিকে তুলে ধরি — চারটি ডিসিপ্লিন (ইন্টেরিয়র, আর্কিটেকচারাল, এক্সটেরিয়র, ল্যান্ডস্কেপ), ১০+ বছর, আর্কিটেক্ট ও ইঞ্জিনিয়ারদের ১৫+ সদস্যের টিম, আর মিরপুর ও বাড্ডায় ইন-হাউস ম্যানুফ্যাকচারিং — তারপর পুরো ২৯ পেজের ক্যাটালগটি গোছানো অনলাইন শপে রূপ দিই: প্রতিটি প্রোডাক্টে ছবি, মাপ আর তিনটি প্রাইসিং টিয়ার। ক্যাটাগরি ও সার্চে ফোনেই সহজ ব্রাউজিং, কার্ট আগ্রহকে রেডি এনকোয়ারিতে বদলায়, আর ৩৬০টি সত্যিকারের প্রজেক্ট-ছবির ডেলিভারি অ্যালবাম কাজের প্রমাণ হয়ে দাঁড়ায়। দামের সাথে থাকে কথা — চূড়ান্ত দাম কোম্পানির সাথে নিশ্চিত করুন: অর্ডার-নির্ভর ব্যবসার জন্য সৎ ই-কমার্স।"
      },
      deliverables: {
        en: ["Design-build service pages (interior, architectural, landscape)", "Company profile: 10+ years, 15+ professionals, Mirpur & Badda manufacturing", "Online catalogue of 25 products with 3 pricing tiers", "Category browsing and product search", "Cart → composed WhatsApp/email enquiry", "360-photo delivery project album", "Blog for design inspiration", "Mobile-first shop experience", "SEO setup with product metadata"],
        bn: ["ডিজাইন-বিল্ড সার্ভিস পেজ (ইন্টেরিয়র, আর্কিটেকচারাল, ল্যান্ডস্কেপ)", "কোম্পানি প্রোফাইল: ১০+ বছর, ১৫+ প্রফেশনাল, মিরপুর ও বাড্ডায় ম্যানুফ্যাকচারিং", "২৫ প্রোডাক্টের অনলাইন ক্যাটালগ, ৩টি প্রাইসিং টিয়ার", "ক্যাটাগরি ব্রাউজিং ও প্রোডাক্ট সার্চ", "কার্ট → রেডি WhatsApp/ইমেইল এনকোয়ারি", "৩৬০ ছবির ডেলিভারি প্রজেক্ট অ্যালবাম", "ডিজাইন ইন্সপিরেশনের ব্লগ", "মোবাইল-ফার্স্ট শপ এক্সপেরিয়েন্স", "প্রোডাক্ট মেটাডেটাসহ SEO সেটআপ"]
      },
      images: {
        cover: "dd-home.webp",
        desktop: ["dd-home.webp", "dd-shop.webp", "dd-product.webp"],
        mobile: ["dd-shop-m.webp", "dd-product-m.webp"]
      },
      liveUrl: "https://designdecor.com.bd/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "equipments-parts",
      coverType: "screenshot",
      client: "Equipments Parts Collection",
      title: {
        en: "Bilingual Catalogue Site for a Heavy-Equipment Parts Distributor",
        bn: "হেভি ইকুইপমেন্ট পার্টস ডিস্ট্রিবিউটরের জন্য দ্বিভাষিক ক্যাটালগ সাইট"
      },
      industry: { en: "Industrial — Heavy Equipment Spare Parts", bn: "ইন্ডাস্ট্রিয়াল — হেভি ইকুইপমেন্ট স্পেয়ার পার্টস" },
      year: "2026",
      categories: ["business-website", "industrial", "bilingual"],
      services: {
        en: ["Bilingual catalogue (EN + Bangla)", "Brand catalogues: CTP, HANDOK, ITR, JIC", "Category-based product browsing", "Request-a-quote flow", "Company & contact pages"],
        bn: ["দ্বিভাষিক ক্যাটালগ (ইংরেজি + বাংলা)", "ব্র্যান্ড ক্যাটালগ: CTP, HANDOK, ITR, JIC", "ক্যাটাগরি-ভিত্তিক প্রোডাক্ট ব্রাউজিং", "রিকোয়েস্ট-আ-কোট ফ্লো", "কোম্পানি ও কন্টাক্ট পেজ"]
      },
      summary: {
        en: "A bilingual catalogue site for a Dhaka-based distributor of heavy earth-moving equipment, mining and gas-generator spare parts — organised by the brands buyers already know, with a request-a-quote flow for trade customers.",
        bn: "ঢাকাভিত্তিক হেভি ইকুইপমেন্ট, মাইনিং ও গ্যাস জেনারেটর স্পেয়ার পার্টস ডিস্ট্রিবিউটরের জন্য দ্বিভাষিক ক্যাটালগ সাইট — ক্রেতাদের পরিচিত ব্র্যান্ড অনুযায়ী সাজানো, ট্রেড ক্রেতাদের জন্য কোট রিকোয়েস্ট ফ্লোসহ।"
      },
      challenge: {
        en: "Spare-parts buyers search by machine model and part brand. The distributor needed a catalogue that trade customers could browse quickly in English or Bangla, and a simple way to turn browsing into a quote request instead of endless phone tag.",
        bn: "স্পেয়ার পার্টসের ক্রেতা খোঁজেন মেশিন মডেল ও পার্ট ব্র্যান্ড ধরে। ডিস্ট্রিবিউটরের দরকার ছিল এমন ক্যাটালগ — যা ট্রেড ক্রেতা ইংরেজি বা বাংলায় দ্রুত ব্রাউজ করতে পারেন, আর ব্রাউজিংকে সহজে কোট রিকোয়েস্টে রূপ দেয়।"
      },
      approach: {
        en: "We organised the catalogue around the brands the industry already knows — CTP, HANDOK, ITR and JIC — kept navigation category-first, presented both languages for local and international buyers, and made Request a Quote reachable from every screen.",
        bn: "ক্যাটালগ সাজিয়েছি ইন্ডাস্ট্রির পরিচিত ব্র্যান্ডগুলোকে কেন্দ্র করে — CTP, HANDOK, ITR ও JIC — নেভিগেশন ক্যাটাগরি-ফার্স্ট রেখেছি, দেশি ও বিদেশি ক্রেতাদের জন্য দুই ভাষা রেখেছি, আর Request a Quote প্রতিটি স্ক্রিন থেকে পৌঁছানো যায় এমন করেছি।"
      },
      deliverables: {
        en: ["Bilingual catalogue website (EN + Bangla)", "Brand-wise catalogues: CTP, HANDOK, ITR, JIC, ZW, WYS, KPMC", "Category-based product browsing", "Request-a-quote enquiry flow", "Company and contact pages", "Mobile-first responsive design"],
        bn: ["দ্বিভাষিক ক্যাটালগ ওয়েবসাইট (ইংরেজি + বাংলা)", "ব্র্যান্ড-ভিত্তিক ক্যাটালগ: CTP, HANDOK, ITR, JIC, ZW, WYS, KPMC", "ক্যাটাগরি-ভিত্তিক প্রোডাক্ট ব্রাউজিং", "রিকোয়েস্ট-আ-কোট এনকোয়ারি ফ্লো", "কোম্পানি ও কন্টাক্ট পেজ", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "ep-cover.webp",
        desktop: ["ep-cover.webp", "ep-full.webp"],
        mobile: ["ep-mobile.webp"]
      },
      liveUrl: "https://equipmentspartscollection.com/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "skincare-stylist",
      coverType: "screenshot",
      client: "SkinCare Stylist",
      title: {
        en: "Editorial Skincare Publication in WordPress",
        bn: "ওয়ার্ডপ্রেসে এডিটরিয়াল স্কিনকেয়ার পাবলিকেশন"
      },
      industry: { en: "Beauty & Skincare — Content", bn: "বিউটি ও স্কিনকেয়ার — কনটেন্ট" },
      year: "2026",
      categories: ["business-website", "wordpress"],
      services: {
        en: ["WordPress design & development", "Custom Elementor layouts", "Editorial serif identity", "Blog & About structure", "On-site search", "Managed hosting setup"],
        bn: ["ওয়ার্ডপ্রেস ডিজাইন ও ডেভেলপমেন্ট", "কাস্টম Elementor লেআউট", "এডিটরিয়াল সেরিফ আইডেন্টিটি", "ব্লগ ও অ্যাবাউট স্ট্রাকচার", "সাইট-সার্চ", "ম্যানেজড হোস্টিং সেটআপ"]
      },
      summary: {
        en: "An editorial skincare publication with a fashion-magazine feel — a giant serif wordmark, calm typography and a deliberately small page set, built in WordPress with Elementor so the owner can keep publishing without touching code.",
        bn: "ফ্যাশন-ম্যাগাজিন ফিলের এডিটরিয়াল স্কিনকেয়ার পাবলিকেশন — বিশাল সেরিফ ওয়ার্ডমার্ক, শান্ত টাইপোগ্রাফি আর ইচ্ছাকৃতভাবে ছোট পেজ সেট; ওয়ার্ডপ্রেস + Elementor-এ তৈরি, যাতে মালিক কোড ছুঁয়েই না লিখতে পারেন।"
      },
      challenge: {
        en: "The client wanted a skincare publication that reads like a fashion magazine rather than a typical blog — big type, calm whitespace, and a structure a non-technical owner can keep writing in.",
        bn: "ক্লায়েন্ট চেয়েছিলেন এমন স্কিনকেয়ার পাবলিকেশন যা সাধারণ ব্লগের বদলে ফ্যাশন ম্যাগাজিনের মতো পড়া যায় — বড় টাইপ, শান্ত হোয়াইটস্পেস, আর নন-টেকনিক্যাল মালিকও যেখানে লিখে যেতে পারেন এমন স্ট্রাকচার।"
      },
      approach: {
        en: "We built the site in WordPress with Elementor so publishing needs no code, chose an editorial serif identity, and kept the page set deliberately small: blog, about, search — everything else is the writing.",
        bn: "ওয়ার্ডপ্রেস + Elementor-এ বানিয়েছি যাতে পাবলিশিংয়ে কোড লাগে না, বেছে নিয়েছি এডিটরিয়াল সেরিফ আইডেন্টিটি, আর পেজ সেট ইচ্ছা করেই ছোট রেখেছি: ব্লগ, অ্যাবাউট, সার্চ — বাকিটা সবই লেখা।"
      },
      deliverables: {
        en: ["WordPress website (GoDaddy managed hosting)", "Custom Elementor layouts", "Editorial typography identity", "Blog and About structure", "On-site search"],
        bn: ["ওয়ার্ডপ্রেস ওয়েবসাইট (GoDaddy ম্যানেজড হোস্টিং)", "কাস্টম Elementor লেআউট", "এডিটরিয়াল টাইপোগ্রাফি আইডেন্টিটি", "ব্লগ ও অ্যাবাউট স্ট্রাকচার", "সাইট-সার্চ"]
      },
      images: {
        cover: "sc-cover.webp",
        desktop: ["sc-cover.webp", "sc-full.webp"],
        mobile: ["sc-mobile.webp"]
      },
      liveUrl: "https://skincarestylist.com/",
      note: {
        en: "Live project — currently in coming-soon mode; captured from the logged-in view.",
        bn: "লাইভ প্রজেক্ট — সর্বজনীন লঞ্চের আগে কামিং-সুন মোডে আছে; লগইন করা ভিউ থেকে ক্যাপচার করা।"
      }
    },
    {
      slug: "vaygains",
      coverType: "screenshot",
      client: "VAYGA (VayGains)",
      title: {
        en: "Corporate Site for a Commercial Insurance Brokerage",
        bn: "কমার্শিয়াল ইনস্যুরেন্স ব্রোকারেজের জন্য কর্পোরেট সাইট"
      },
      industry: { en: "Insurance — B2B Services", bn: "ইনস্যুরেন্স — বি২বি সার্ভিস" },
      year: "2026",
      categories: ["business-website", "corporate", "wordpress"],
      services: {
        en: ["WordPress corporate website", "Industries & approach pages", "Consultation request flow", "Dark cinematic art direction"],
        bn: ["ওয়ার্ডপ্রেস কর্পোরেট ওয়েবসাইট", "ইন্ডাস্ট্রিজ ও অ্যাপ্রোচ পেজ", "কনসালটেশন রিকোয়েস্ট ফ্লো", "ডার্ক সিনেমাটিক আর্ট ডিরেকশন"]
      },
      summary: {
        en: "A corporate presence for a commercial insurance brokerage and risk-management consultancy — dark, cinematic art direction with a clear consultation path for business clients.",
        bn: "কমার্শিয়াল ইনস্যুরেন্স ব্রোকারেজ ও রিস্ক-ম্যানেজমেন্ট কনসালটিংয়ের জন্য কর্পোরেট উপস্থিতি — ডার্ক, সিনেমাটিক আর্ট ডিরেকশন আর ব্যবসায়িক ক্লায়েন্টের জন্য স্পষ্ট কনসালটেশন পথ।"
      },
      challenge: {
        en: "Insurance brokerage sells trust and expertise. The site had to read senior and calm from the first scroll, explain the industries served, and route serious enquiries into a consultation request.",
        bn: "ইনস্যুরেন্স ব্রোকারেজ বিক্রি করে আস্থা ও দক্ষতা। সাইটকে প্রথম স্ক্রলেই সিনিয়র ও শান্ত মনে হতে হবে, যে সেক্টরগুলোতে সার্ভিস দেয় তা ব্যাখ্যা করতে হবে, আর সিরিয়াস এনকোয়ারিকে কনসালটেশন রিকোয়েস্টে পৌঁছে দিতে হবে।"
      },
      approach: {
        en: "We kept the design deliberately restrained — a dark, photographic hero, short confident copy, and a page structure that moves a visitor from industries to the firm's approach to a consultation request.",
        bn: "ডিজাইন ইচ্ছা করেই সংযত রাখা হয়েছে — ডার্ক, ফটোগ্রাফিক হিরো, ছোট আত্মবিশ্বাসী কপি, আর এমন পেজ স্ট্রাকচার যা ভিজিটরকে ইন্ডাস্ট্রিজ থেকে ফার্মের অ্যাপ্রোচ হয়ে কনসালটেশন রিকোয়েস্টে পৌঁছে দেয়।"
      },
      deliverables: {
        en: ["WordPress corporate website", "Home, About, Industries, Approach pages", "Consultation request flow", "Responsive design"],
        bn: ["ওয়ার্ডপ্রেস কর্পোরেট ওয়েবসাইট", "হোম, অ্যাবাউট, ইন্ডাস্ট্রিজ, অ্যাপ্রোচ পেজ", "কনসালটেশন রিকোয়েস্ট ফ্লো", "রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "vy-cover.webp",
        desktop: ["vy-cover.webp", "vy-full.webp"],
        mobile: ["vy-mobile.webp"]
      },
      liveUrl: "https://vaygains.com",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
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
        bn: ["অনলাইন শপ (ওয়ার্ডপ্রেস + WooCommerce)", "ক্যাটাগরি নেভিগেশন: চোখ, ফেস, বডি, লিপস, স্কিন টাইপ, বেবি কেয়ার", "প্রোডাক্ট সার্চ", "কার্ট ও সাইন-ইন ফ্লো", "ব্র্যান্ড শোকেস (Missha, COSRX)", "বাংলা-ফার্স্ট স্টোরফ্রন্ট"]
      },
      summary: {
        en: "A Bangla-language skincare shop stocking Korean brands like Missha and COSRX — search, categories by skin concern, a working cart and sign-in, so a first-time buyer can find and order in minutes.",
        bn: "মিশা ও কোসরেক্সের মতো কোরিয়ান ব্র্যান্ডসহ বাংলা-ভাষার স্কিনকেয়ার শপ — সার্চ, স্কিন কনসার্ন ধরে ক্যাটাগরি, কার্ট ও সাইন-ইন, যাতে নতুন ক্রেতাও মিনিটেই খুঁজে অর্ডার করতে পারেন।"
      },
      challenge: {
        en: "K-beauty shoppers search by skin concern and product type, in Bangla. The shop needed category-first navigation, fast search and a familiar cart flow — on a storefront that reads naturally in Bangla.",
        bn: "কে-বিউটি ক্রেতা খোঁজেন স্কিন কনসার্ন ও প্রোডাক্ট টাইপ ধরে, বাংলায়। শপে দরকার ছিল ক্যাটাগরি-ফার্স্ট নেভিগেশন, দ্রুত সার্চ আর পরিচিত কার্ট ফ্লো — এমন স্টোরফ্রন্টে যা বাংলায় স্বাভাবিকভাবে পড়া যায়।"
      },
      approach: {
        en: "We structured the catalogue the way skincare shoppers think — eyes, face, body, lips, skin type, baby care — put search in the header, and kept the purchase path (cart → sign-in → order) short.",
        bn: "ক্যাটালগ সাজিয়েছি স্কিনকেয়ার ক্রেতার ভাবনার মতোই — চোখ, ফেস, বডি, লিপস, স্কিন টাইপ, বেবি কেয়ার — হেডারে সার্চ, আর কেনার পথ (কার্ট → সাইন-ইন → অর্ডার) ছোট রেখেছি।"
      },
      deliverables: {
        en: ["Bangla storefront (WordPress + WooCommerce)", "Category & skin-type navigation", "Product search", "Cart and customer accounts", "Brand landing showcases"],
        bn: ["বাংলা স্টোরফ্রন্ট (ওয়ার্ডপ্রেস + WooCommerce)", "ক্যাটাগরি ও স্কিন-টাইপ নেভিগেশন", "প্রোডাক্ট সার্চ", "কার্ট ও কাস্টমার অ্যাকাউন্ট", "ব্র্যান্ড ল্যান্ডিং শোকেস"]
      },
      images: {
        cover: "pb-cover.webp",
        desktop: ["pb-cover.webp", "pb-full.webp"],
        mobile: ["pb-mobile.webp"]
      },
      liveUrl: "https://perbelo.com/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "sheba-supplier",
      coverType: "screenshot",
      client: "সেবা সাপ্লায়ার বিডি (Sheba Supplier BD)",
      title: {
        en: "Bangla-First Site for a Dhaka Construction Supplier",
        bn: "ঢাকার নির্মাণ সামগ্রী সরবরাহকারীর জন্য বাংলা-ফার্স্ট সাইট"
      },
      industry: { en: "Construction Materials & Engineering Services", bn: "নির্মাণ সামগ্রী ও প্রকৌশল সেবা" },
      year: "2026",
      categories: ["business-website", "industrial", "bilingual"],
      services: {
        en: ["Bangla-first business website", "Service pages: RAJUK/NHA support, electrical, sanitary-plumbing, CCTV", "Quote request + WhatsApp contact", "English version toggle", "Fast static build"],
        bn: ["বাংলা-ফার্স্ট বিজনেস ওয়েবসাইট", "সার্ভিস পেজ: RAJUK/NHA সহায়তা, ইলেকট্রিক্যাল, স্যানিটারি-প্লাম্বিং, CCTV", "কোট রিকোয়েস্ট + WhatsApp যোগাযোগ", "ইংরেজি ভার্সন টগল", "দ্রুত স্ট্যাটিক বিল্ড"]
      },
      summary: {
        en: "A Bangla-first site for a Dhaka construction-materials supplier and engineering service — steel and materials supply, RAJUK/NHA application support and installation services, with quote requests one WhatsApp tap away.",
        bn: "ঢাকার নির্মাণ সামগ্রী সরবরাহকারী ও প্রকৌশল সেবা প্রতিষ্ঠানের বাংলা-ফার্স্ট সাইট — স্টিল ও সামগ্রী সরবরাহ, RAJUK/NHA আবেদন সহায়তা আর ইনস্টলেশন সেবা; কোট রিকোয়েস্ট এক WhatsApp ট্যাপ দূরে।"
      },
      challenge: {
        en: "Construction clients in Dhaka call suppliers they trust. Sheba Supplier needed its full service range — supply, RAJUK/NHA support, installations — explained clearly in Bangla, with a quote path faster than a phone call.",
        bn: "ঢাকার নির্মাণ ক্লায়েন্ট ফোন করেন যে সাপ্লায়ারকে বিশ্বাস করেন, তাকেই। সেবা সাপ্লায়ারের দরকার ছিল পুরো সার্ভিস রেঞ্জ — সরবরাহ, RAJUK/NHA সহায়তা, ইনস্টলেশন — বাংলায় স্পষ্টভাবে ব্যাখ্যা করা, আর ফোনকলের চেয়ে দ্রুত কোট-পথ।"
      },
      approach: {
        en: "We wrote the whole site Bangla-first with an English toggle, structured services the way clients ask for them, and put quote requests on WhatsApp — the channel contractors actually use.",
        bn: "পুরো সাইট লিখেছি বাংলা-ফার্স্ট, সাথে ইংরেজি টগল; সার্ভিসগুলো সাজিয়েছি ক্লায়েন্ট যেভাবে চান সেভাবেই, আর কোট রিকোয়েস্ট রেখেছি WhatsApp-এ — ঠিকাদাররা যে চ্যানেলটাই ব্যবহার করেন।"
      },
      deliverables: {
        en: ["Bangla-first website with English toggle", "Service pages (supply, RAJUK/NHA, electrical, sanitary-plumbing, CCTV)", "Quote request via call or WhatsApp", "Static hosting — fast on mobile networks"],
        bn: ["বাংলা-ফার্স্ট ওয়েবসাইট, ইংরেজি টগলসহ", "সার্ভিস পেজ (সরবরাহ, RAJUK/NHA, ইলেকট্রিক্যাল, স্যানিটারি-প্লাম্বিং, CCTV)", "কল বা WhatsApp-এ কোট রিকোয়েস্ট", "স্ট্যাটিক হোস্টিং — মোবাইল নেটওয়ার্কেও দ্রুত"]
      },
      images: {
        cover: "sb-cover.webp",
        desktop: ["sb-cover.webp", "sb-full.webp"],
        mobile: ["sb-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/sheba-supplier-bd/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "skylark-education",
      coverType: "screenshot",
      client: "Skylark Education",
      title: {
        en: "English-Learning Platform for SSC & HSC Students",
        bn: "এসএসসি ও এইচএসসি শিক্ষার্থীদের ইংরেজি শেখার প্ল্যাটফর্ম"
      },
      industry: { en: "Education — English Learning", bn: "শিক্ষা — ইংরেজি শেখা" },
      year: "2026",
      categories: ["education", "business-website"],
      services: {
        en: ["Education platform design", "Section library: grammar, literature, academic, writing", "Board questions & admission resources", "On-site search", "Login / registration flow"],
        bn: ["এডুকেশন প্ল্যাটফর্ম ডিজাইন", "সেকশন লাইব্রেরি: গ্রামার, লিটারেচার, অ্যাকাডেমিক, রাইটিং", "বোর্ড প্রশ্ন ও ভর্তি রিসোর্স", "সাইট-সার্চ", "লগইন / রেজিস্ট্রেশন ফ্লো"]
      },
      summary: {
        en: "A free, syllabus-aligned English-learning platform for SSC and HSC students — organised into grammar, literature, academic and writing sections with board questions and admission resources.",
        bn: "এসএসসি ও এইচএসসি শিক্ষার্থীদের জন্য ফ্রি, সিলেবাস-সংযুক্ত ইংরেজি শেখার প্ল্যাটফর্ম — গ্রামার, লিটারেচার, অ্যাকাডেমিক ও রাইটিং সেকশনে সাজানো, সাথে বোর্ড প্রশ্ন ও ভর্তি রিসোর্স।"
      },
      challenge: {
        en: "Students preparing for SSC and HSC need structured English resources they can actually find — by topic and by exam — not a pile of unorganised posts.",
        bn: "এসএসসি-এইচএসসির প্রস্তুতি নেওয়া শিক্ষার্থীদের দরকার গোছানো ইংরেজি রিসোর্স — টপিক ও পরীক্ষা ধরে খুঁজে পাওয়া যায় এমন — এলোমেলো পোস্টের স্তূপ নয়।"
      },
      approach: {
        en: "We organised the platform around the syllabus: grammar, literature, academic and writing as first-class sections, board questions and admission as their own paths, plus search and accounts for returning students.",
        bn: "প্ল্যাটফর্ম সাজিয়েছি সিলেবাস ধরে: গ্রামার, লিটারেচার, অ্যাকাডেমিক ও রাইটিং আলাদা সেকশন, বোর্ড প্রশ্ন ও ভর্তির জন্য নিজস্ব পথ, সাথে সার্চ আর পুরনো শিক্ষার্থীদের জন্য অ্যাকাউন্ট।"
      },
      deliverables: {
        en: ["Education platform (static build)", "Grammar, Literature, Academic, Writing sections", "Board questions & admission resources", "Search and login/registration", "Mobile-first responsive design"],
        bn: ["এডুকেশন প্ল্যাটফর্ম (স্ট্যাটিক বিল্ড)", "গ্রামার, লিটারেচার, অ্যাকাডেমিক, রাইটিং সেকশন", "বোর্ড প্রশ্ন ও ভর্তি রিসোর্স", "সার্চ ও লগইন/রেজিস্ট্রেশন", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "sk-cover.webp",
        desktop: ["sk-cover.webp", "sk-full.webp"],
        mobile: ["sk-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/skylark-education/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "zikrabd",
      coverType: "screenshot",
      client: "ZikraBD",
      title: {
        en: "Bangla Online Shop with Nationwide COD Delivery",
        bn: "সারা দেশে ক্যাশ অন ডেলিভারিসহ বাংলা অনলাইন শপ"
      },
      industry: { en: "E-commerce — Mother & Baby, Lifestyle", bn: "ই-কমার্স — মাদার ও বেবি, লাইফস্টাইল" },
      year: "2026",
      categories: ["ecom", "bilingual"],
      services: {
        en: ["Bangla online shop", "Category catalogue with product counts", "Product search", "Track-order flow", "Cart + customer sign-up", "Hot deals section", "WhatsApp contact"],
        bn: ["বাংলা অনলাইন শপ", "প্রোডাক্ট কাউন্টসহ ক্যাটাগরি ক্যাটালগ", "প্রোডাক্ট সার্চ", "ট্র্যাক-অর্ডার ফ্লো", "কার্ট + কাস্টমার সাইন-আপ", "হট ডিলস সেকশন", "WhatsApp যোগাযোগ"]
      },
      summary: {
        en: "A Bangla online shop for mother & baby, jewellery, personal care and more — cash on delivery nationwide, with order tracking, hot deals and WhatsApp contact built into the shopping flow.",
        bn: "মাদার ও বেবি, জুয়েলারি, পার্সোনাল কেয়ারসহ বাংলা অনলাইন শপ — সারা দেশে ক্যাশ অন ডেলিভারি, শপিং ফ্লোতেই অর্ডার ট্র্যাকিং, হট ডিলস আর WhatsApp যোগাযোগ।"
      },
      challenge: {
        en: "Bangladeshi shoppers buy on trust: they want to see the category range, pay cash on delivery, and reach a real person fast. ZikraBD needed a storefront that answers all three in Bangla.",
        bn: "বাংলাদেশি ক্রেতা কেনেন আস্থায়: ক্যাটাগরি রেঞ্জ দেখতে চান, ক্যাশ অন ডেলিভারিতে পরিশোধ করতে চান, আর দ্রুত একজন মানুষের সাথে কথা বলতে চান। জিকরাবিডির দরকার ছিল বাংলায় এই তিনটিরই উত্তর দেওয়া স্টোরফ্রন্ট।"
      },
      approach: {
        en: "We built the shop around the catalogue — categories with live product counts, search in the header, track-order and sign-up up top — and kept cash-on-delivery plus a WhatsApp number visible everywhere.",
        bn: "শপ সাজিয়েছি ক্যাটালগকে কেন্দ্র করে — লাইভ প্রোডাক্ট কাউন্টসহ ক্যাটাগরি, হেডারে সার্চ, উপরে ট্র্যাক-অর্ডার ও সাইন-আপ — আর ক্যাশ অন ডেলিভারি ও WhatsApp নম্বর সর্বত্র দৃশ্যমান রেখেছি।"
      },
      deliverables: {
        en: ["Bangla e-commerce storefront", "10 shop categories with product counts", "Product search", "Track-order flow", "Cart + customer sign-up", "Hot deals section", "WhatsApp-first contact"],
        bn: ["বাংলা ই-কমার্স স্টোরফ্রন্ট", "১০টি শপ ক্যাটাগরি, প্রোডাক্ট কাউন্টসহ", "প্রোডাক্ট সার্চ", "ট্র্যাক-অর্ডার ফ্লো", "কার্ট + কাস্টমার সাইন-আপ", "হট ডিলস সেকশন", "WhatsApp-ফার্স্ট যোগাযোগ"]
      },
      images: {
        cover: "zk-cover.webp",
        desktop: ["zk-cover.webp", "zk-full.webp"],
        mobile: ["zk-mobile.webp"]
      },
      liveUrl: "https://zikrabd.surge.sh/index.html",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "glassy-international",
      coverType: "photo",
      client: "Glassy International Ltd",
      title: {
        en: "WordPress Catalogue & Enquiry Site for an Apparel Buying House",
        bn: "পোশাক ক্রয় প্রতিষ্ঠানের জন্য ওয়ার্ডপ্রেস ক্যাটালগ ও এনকোয়ারি সাইট"
      },
      industry: { en: "Apparel Buying House — Garments Export", bn: "পোশাক ক্রয় প্রতিষ্ঠান — গার্মেন্টস রপ্তানি" },
      year: "2026",
      categories: ["business-website", "ecom", "wordpress", "corporate"],
      services: {
        en: ["WordPress catalogue website", "38-product catalogue with categories & search", "Product enquiry flow", "Company profile & certifications", "Elementor-editable content", "Live chat"],
        bn: ["ওয়ার্ডপ্রেস ক্যাটালগ ওয়েবসাইট", "ক্যাটাগরি ও সার্চসহ ৩৮ প্রোডাক্টের ক্যাটালগ", "প্রোডাক্ট এনকোয়ারি ফ্লো", "কোম্পানি প্রোফাইল ও সার্টিফিকেশন", "Elementor দিয়ে এডিট করা যায় এমন কনটেন্ট", "লাইভ চ্যাট"]
      },
      summary: {
        en: "A WordPress catalogue and enquiry site for a Dhaka apparel buying house established in 2008 — 38 products in 9 categories for buyers in the USA, Europe and Canada, with 10.25 million pieces exported and 95% on-time shipment.",
        bn: "২০০৮ সালে প্রতিষ্ঠিত ঢাকার একটি পোশাক ক্রয় প্রতিষ্ঠানের জন্য ওয়ার্ডপ্রেস ক্যাটালগ ও এনকোয়ারি সাইট — যুক্তরাষ্ট্র, ইউরোপ ও কানাডার ক্রেতাদের জন্য ৯ ক্যাটাগরিতে ৩৮টি প্রোডাক্ট, ১০.২৫ মিলিয়ন পিস রপ্তানি আর ৯৫% সময়মতো শিপমেন্ট।"
      },
      challenge: {
        en: "The buying house exports to buyers in the USA, Europe and Canada, but buyers needed one place to browse the full garment range by category, check specifications, and send an enquiry about a specific product — with the company's profile, certifications and track record alongside it.",
        bn: "ক্রয় প্রতিষ্ঠানটি যুক্তরাষ্ট্র, ইউরোপ ও কানাডার ক্রেতাদের কাছে রপ্তানি করে, কিন্তু ক্রেতাদের দরকার ছিল এক জায়গায় পুরো গার্মেন্টস রেঞ্জ ক্যাটাগরি ধরে ব্রাউজ করা, স্পেসিফিকেশন যাচাই করা, আর নির্দিষ্ট প্রোডাক্ট নিয়ে এনকোয়ারি পাঠানো — সাথে কোম্পানির প্রোফাইল, সার্টিফিকেশন ও ট্র্যাক রেকর্ড।"
      },
      approach: {
        en: "We rebuilt the site in WordPress with Elementor so the Glassy team can update products and pages themselves, organised 38 products into 9 categories with search and filters, added a product enquiry flow with live chat, and published the full company profile — export figures, certifications and the managing director's message.",
        bn: "আমরা সাইটটি ওয়ার্ডপ্রেস + Elementor-এ নতুন করে বানিয়েছি, যাতে গ্লাসি টিম নিজেই প্রোডাক্ট ও পেজ আপডেট করতে পারে। ৩৮টি প্রোডাক্ট ৯টি ক্যাটাগরিতে সাজানো হয়েছে, সার্চ ও ফিল্টারসহ; প্রোডাক্ট এনকোয়ারি ফ্লো আর লাইভ চ্যাট যোগ করা হয়েছে; আর প্রকাশ করা হয়েছে পুরো কোম্পানি প্রোফাইল — রপ্তানির পরিসংখ্যান, সার্টিফিকেশন ও ব্যবস্থাপনা পরিচালকের বার্তা।"
      },
      deliverables: {
        en: ["WordPress catalogue website (Elementor)", "38 products in 9 categories, with search & filters", "Product enquiry flow + live chat", "Company profile with export figures & certifications", "BGBA Membership No. B-00283 (valid to 30 Jun 2027) and BGMEA Reg. No. AM 1586 (valid to 31 Dec 2026)", "Managing director's message & team", "Mobile-first responsive design", "SEO setup"],
        bn: ["ওয়ার্ডপ্রেস ক্যাটালগ ওয়েবসাইট (Elementor)", "সার্চ ও ফিল্টারসহ ৯ ক্যাটাগরিতে ৩৮টি প্রোডাক্ট", "প্রোডাক্ট এনকোয়ারি ফ্লো + লাইভ চ্যাট", "রপ্তানির পরিসংখ্যান ও সার্টিফিকেশনসহ কোম্পানি প্রোফাইল", "BGBA মেম্বারশিপ নং B-00283 (৩০ জুন ২০২৭ পর্যন্ত বৈধ) ও BGMEA রেজি. নং AM 1586 (৩১ ডিসেম্বর ২০২৬ পর্যন্ত বৈধ)", "ব্যবস্থাপনা পরিচালকের বার্তা ও টিম", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন", "SEO সেটআপ"]
      },
      images: {
        cover: "gi-cover.webp",
        desktop: ["gi-cover.webp", "gi-full.webp"],
        mobile: ["gi-mobile.webp"]
      },
      liveUrl: "https://glassyinternational.com/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "signora-shop",
      coverType: "typographic",
      client: "Signora Shop (সিগনোরা)",
      title: {
        en: "Premium Bengali Cosmetics E-commerce Frontend",
        bn: "প্রিমিয়াম বাংলা প্রসাধনী ই-কমার্স ফ্রন্টএন্ড"
      },
      industry: { en: "Beauty & Cosmetics — E-commerce", bn: "বিউটি ও কসমেটিকস — ই-কমার্স" },
      year: "2026",
      categories: ["ecom", "bilingual"],
      services: {
        en: ["Bengali e-commerce storefront", "36-product catalogue with categories & search", "Cart, wishlist & coupons", "Cash-on-delivery checkout", "Order tracking", "Beauty blog"],
        bn: ["বাংলা ই-কমার্স স্টোরফ্রন্ট", "ক্যাটাগরি ও সার্চসহ ৩৬ প্রোডাক্টের ক্যাটালগ", "কার্ট, উইশলিস্ট ও কুপন", "ক্যাশ অন ডেলিভারি চেকআউট", "অর্ডার ট্র্যাকিং", "বিউটি ব্লগ"]
      },
      summary: {
        en: "A premium Bengali cosmetics shop — 36+ skincare, makeup, hair-care and perfume products with cart, wishlist, coupons and cash on delivery across all 64 districts.",
        bn: "প্রিমিয়াম বাংলা প্রসাধনী শপ — স্কিনকেয়ার, মেকআপ, চুলের যত্ন ও পারফিউমের ৩৬+ প্রোডাক্ট; কার্ট, উইশলিস্ট, কুপন আর সারা দেশের ৬৪ জেলায় ক্যাশ অন ডেলিভারি।"
      },
      challenge: {
        en: "Bangladeshi beauty shoppers buy on trust and convenience: they want to browse by skin concern, see honest prices with discounts, and pay cash on delivery — all in Bangla, on a phone.",
        bn: "বাংলাদেশি বিউটি ক্রেতা কেনেন আস্থা ও সুবিধায়: স্কিন কনসার্ন ধরে ব্রাউজ করতে চান, ছাড়সহ সৎ দাম দেখতে চান, আর ক্যাশ অন ডেলিভারিতে পরিশোধ করতে চান — সবই বাংলায়, ফোনে।"
      },
      approach: {
        en: "We built a Bangla-first storefront around the catalogue — categories by skin concern and product type, search in the header, bestsellers and offers up front — with a full cart, wishlist, coupons (SIGNORA10, WELCOME50, RUPMAYA20) and a cash-on-delivery checkout, plus order tracking and a beauty-tips blog.",
        bn: "বাংলা-ফার্স্ট স্টোরফ্রন্ট সাজিয়েছি ক্যাটালগকে কেন্দ্র করে — স্কিন কনসার্ন ও প্রোডাক্ট টাইপ ধরে ক্যাটাগরি, হেডারে সার্চ, সামনে বেস্টসেলার ও অফার — সাথে পূর্ণ কার্ট, উইশলিস্ট, কুপন (SIGNORA10, WELCOME50, RUPMAYA20), ক্যাশ অন ডেলিভারি চেকআউট, অর্ডার ট্র্যাকিং আর বিউটি-টিপস ব্লগ।"
      },
      deliverables: {
        en: ["Bengali e-commerce frontend (36+ products)", "Category catalogue with search", "Cart, wishlist & coupon codes", "Cash-on-delivery checkout", "Order tracking flow", "Delivery: Dhaka ৳60, outside Dhaka ৳120, free over ৳2000", "Beauty tips blog", "Mobile-first responsive design"],
        bn: ["বাংলা ই-কমার্স ফ্রন্টএন্ড (৩৬+ প্রোডাক্ট)", "সার্চসহ ক্যাটাগরি ক্যাটালগ", "কার্ট, উইশলিস্ট ও কুপন কোড", "ক্যাশ অন ডেলিভারি চেকআউট", "অর্ডার ট্র্যাকিং ফ্লো", "ডেলিভারি: ঢাকা ৳৬০, ঢাকার বাইরে ৳১২০, ৳২০০০+ ফ্রি", "বিউটি টিপস ব্লগ", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "sg-cover.webp",
        desktop: ["sg-cover.webp"],
        mobile: ["sg-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/signora-shop/",
      note: {
        en: "Live preview — frontend demo; no real orders or payments are processed.",
        bn: "লাইভ প্রিভিউ — ফ্রন্টএন্ড ডেমো; আসল অর্ডার বা পেমেন্ট হয় না।"
      }
    },
    {
      slug: "khanafa-restaurant",
      coverType: "typographic",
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
        bn: ["রেস্টুরেন্ট ওয়েবসাইট", "১৪ ক্যাটাগরিতে ৫৫টি খাবারের মেনু", "Foodpanda অর্ডার", "গুগল রিভিউ শোকেস", "গ্যালারি", "যোগাযোগ ও দিকনির্দেশনা"]
      },
      summary: {
        en: "A fast-food restaurant site for Khanafa in Mirpur-1 — momos, smash burgers, shawarma, ramen and signature platters, with a 55-dish menu, Foodpanda ordering and a 5.0 Google rating from 23 reviews.",
        bn: "মিরপুর-১-এর খানাফার ফাস্ট-ফুড রেস্টুরেন্ট সাইট — মোমো, স্ম্যাশ বার্গার, শর্মা, রামেন ও সিগনেচার প্ল্যাটার; ৫৫টি খাবারের মেনু, Foodpanda অর্ডার আর ২৩টি রিভিউতে গুগলে ৫.০ রেটিং।"
      },
      challenge: {
        en: "A small, popular kitchen on Mazar Road needed a site that works like its best regulars talk: what's on the menu, what it costs, when it's open, and how to order — in minutes, on a phone, between classes or before Friday dinner.",
        bn: "মাজার রোডের ছোট, জনপ্রিয় কিচেনটির দরকার ছিল এমন সাইট যা তার সেরা নিয়মিত কাস্টমারদের কথার মতো কাজ করে: মেনুতে কী আছে, দাম কত, কখন খোলা, কীভাবে অর্ডার করবেন — মিনিটেই, ফোনে, ক্লাসের ফাঁকে বা শুক্রবারের ডিনারের আগে।"
      },
      approach: {
        en: "We put the food first — the signature line, the full 55-dish menu across 14 categories, prices per person (৳200–400) and opening hours up front — with Foodpanda ordering, the 15% Foodpanda offer, real Google reviews and directions to 2nd Colony, Mazar Road.",
        bn: "খাবারকে রাখা হয়েছে সবার আগে — সিগনেচার লাইন, ১৪ ক্যাটাগরিতে ৫৫টি খাবারের পূর্ণ মেনু, জনপ্রতি দাম (৳২০০–৪০০) ও খোলার সময় সামনেই — সাথে Foodpanda অর্ডার, Foodpanda-এ ১৫% ছাড়, আসল গুগল রিভিউ আর ২য় কলোনি, মাজার রোডের দিকনির্দেশনা।"
      },
      deliverables: {
        en: ["Restaurant website (static build)", "55-dish menu in 14 categories", "Signature dishes & platters section", "Foodpanda ordering + 15% offer", "Google reviews showcase (5.0, 23 reviews)", "Photo gallery", "Opening hours & directions", "Mobile-first responsive design"],
        bn: ["রেস্টুরেন্ট ওয়েবসাইট (স্ট্যাটিক বিল্ড)", "১৪ ক্যাটাগরিতে ৫৫টি খাবারের মেনু", "সিগনেচার ডিশ ও প্ল্যাটার সেকশন", "Foodpanda অর্ডার + ১৫% অফার", "গুগল রিভিউ শোকেস (৫.০, ২৩টি রিভিউ)", "ছবির গ্যালারি", "খোলার সময় ও দিকনির্দেশনা", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "kh-cover.webp",
        desktop: ["kh-cover.webp"],
        mobile: ["kh-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/khanafa-restaurant/",
      note: {
        en: "Live preview — demo only; orders are not processed on this site.",
        bn: "লাইভ প্রিভিউ — শুধু ডেমো; এই সাইটে অর্ডার নেওয়া হয় না।"
      }
    },
    {
      slug: "whitemind-education",
      coverType: "typographic",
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
        bn: ["এডুকেশন ওয়েবসাইট", "৪টি প্লেলিস্টে ১৩টি P3 লেকচারের ভিডিও লাইব্রেরি", "সিলেবাস ওয়াকথ্রু", "IGCSE ও এ লেভেল কোচিং পেজ", "Facebook রিলস ও YouTube লিংক"]
      },
      summary: {
        en: "A personal teaching site for Md. Abdul Latif, A Level Mathematics teacher (CAIE 9709) — a recorded Pure Mathematics 3 lecture library, syllabus walkthrough and Cambridge-path coaching, with classes at Study Hub, Uttara.",
        bn: "এ লেভেল ম্যাথমেটিকস শিক্ষক (CAIE 9709) মো. আব্দুল লতিফের ব্যক্তিগত টিচিং সাইট — রেকর্ড করা পিওর ম্যাথমেটিকস ৩ লেকচার লাইব্রেরি, সিলেবাস ওয়াকথ্রু ও কেমব্রিজ-পথ কোচিং; ক্লাস উত্তরা স্টাডি হাবে।"
      },
      challenge: {
        en: "A Level students searching for Pure Mathematics 3 help need one calm place: the syllabus explained, every topic in order, and a way to join the coaching — not scattered videos and flyers.",
        bn: "পিওর ম্যাথমেটিকস ৩-এ সাহায্য খুঁজতে থাকা এ লেভেল শিক্ষার্থীদের দরকার এক শান্ত ঠিকানা: সিলেবাস বোঝানো, প্রতিটি টপিক ধারাবাহিকভাবে, আর কোচিংয়ে যোগ দেওয়ার উপায় — ছড়িয়ে থাকা ভিডিও আর ফ্লায়ার নয়।"
      },
      approach: {
        en: "We built the site around the P3 lecture library — 13 lectures in 4 playlists covering algebra, logarithms and exponentials, trigonometry and differentiation — starting from the 3-minute syllabus overview, with the wider 9709 components and IGCSE (0580 & 0606) coaching, Study Hub schedules and links to the official YouTube channel and Facebook page.",
        bn: "সাইট সাজিয়েছি P3 লেকচার লাইব্রেরিকে কেন্দ্র করে — বীজগণিত, লগারিদম ও এক্সপোনেনশিয়াল, ত্রিকোণমিতি ও ডিফারেন্সিয়েশন নিয়ে ৪টি প্লেলিস্টে ১৩টি লেকচার — শুরু ৩ মিনিটের সিলেবাস ওয়াকথ্রু থেকে; সাথে 9709-এর বাকি কম্পোনেন্ট ও IGCSE (0580 ও 0606) কোচিং, স্টাডি হাবের সময়সূচি, আর অফিসিয়াল YouTube চ্যানেল ও Facebook পেজের লিংক।"
      },
      deliverables: {
        en: ["Education website (static build)", "13 P3 lectures in 4 playlists", "Syllabus overview walkthrough", "IGCSE & A Level coaching pages", "Study Hub, Uttara class schedule", "YouTube & Facebook links", "Mobile-first responsive design"],
        bn: ["এডুকেশন ওয়েবসাইট (স্ট্যাটিক বিল্ড)", "৪টি প্লেলিস্টে ১৩টি P3 লেকচার", "সিলেবাস ওভারভিউ ওয়াকথ্রু", "IGCSE ও এ লেভেল কোচিং পেজ", "উত্তরা স্টাডি হাবের ক্লাস সময়সূচি", "YouTube ও Facebook লিংক", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "wm-cover.webp",
        desktop: ["wm-cover.webp"],
        mobile: ["wm-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/whitemind-education/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "hddl-website",
      coverType: "typographic",
      client: "Hyperion Design & Development Ltd. (HDDL)",
      title: {
        en: "Premium Apartments Website for a Dhaka Developer",
        bn: "ঢাকার ডেভেলপারের প্রিমিয়াম অ্যাপার্টমেন্ট ওয়েবসাইট"
      },
      industry: { en: "Real Estate — Residential Development", bn: "রিয়েল এস্টেট — আবাসিক উন্নয়ন" },
      year: "2026",
      categories: ["business-website", "corporate"],
      services: {
        en: ["Real-estate website", "Apartment search (location, bedrooms, size, status)", "Project pages with photos", "Gallery & floor plans", "Enquiry via call & WhatsApp"],
        bn: ["রিয়েল এস্টেট ওয়েবসাইট", "অ্যাপার্টমেন্ট সার্চ (লোকেশন, বেডরুম, সাইজ, স্ট্যাটাস)", "ছবিসহ প্রজেক্ট পেজ", "গ্যালারি ও ফ্লোর প্ল্যান", "কল ও WhatsApp-এ এনকোয়ারি"]
      },
      summary: {
        en: "A website for Hyperion Design & Development Ltd., a REHAB-member developer established in 2000 — 102 buildings completed and 21 projects ongoing, with searchable apartments in Pallabi and Banasree, Dhaka.",
        bn: "২০০০ সালে প্রতিষ্ঠিত REHAB সদস্য ডেভেলপার হাইপেরিয়ন ডিজাইন অ্যান্ড ডেভেলপমেন্ট লি.-এর ওয়েবসাইট — ১০২টি ভবন সম্পন্ন, ২১টি প্রজেক্ট চলমান; ঢাকার পল্লবী ও বনশ্রীতে খোঁজা যায় এমন অ্যাপার্টমেন্টসহ।"
      },
      challenge: {
        en: "Apartment buyers in Dhaka compare location, size and completion status before they ever call. Hyperion needed its track record — 102 buildings handed over — and its current listings searchable in one place, with each project shown on its own page.",
        bn: "ঢাকার অ্যাপার্টমেন্ট ক্রেতা ফোন করার আগেই লোকেশন, সাইজ ও সমাপ্তির অবস্থা তুলনা করেন। হাইপেরিয়নের দরকার ছিল ট্র্যাক রেকর্ড — হস্তান্তর করা ১০২টি ভবন — আর চলমান লিস্টিং এক জায়গায় খোঁজা যায় এমন, প্রতিটি প্রজেক্ট নিজস্ব পেজে।"
      },
      approach: {
        en: "We built the site around search — keyword, location, bedrooms, status and size — with featured apartments, individual project pages (including Hyperion Chayapallab, Hyperion Pride, Park View Building-3 and Mozibur Tower), a gallery with floor plans, and direct call/WhatsApp enquiry on every listing.",
        bn: "সাইট সাজিয়েছি সার্চকে কেন্দ্র করে — কীওয়ার্ড, লোকেশন, বেডরুম, স্ট্যাটাস ও সাইজ — সাথে ফিচার্ড অ্যাপার্টমেন্ট, প্রতিটি প্রজেক্টের আলাদা পেজ (হাইপেরিয়ন ছায়াপল্লব, হাইপেরিয়ন প্রাইড, পার্ক ভিউ বিল্ডিং-৩ ও মজিবর টাওয়ারসহ), ফ্লোর প্ল্যানসহ গ্যালারি, আর প্রতিটি লিস্টিংয়ে সরাসরি কল/WhatsApp এনকোয়ারি।"
      },
      deliverables: {
        en: ["Real-estate website (static build)", "Apartment search with filters", "Featured apartments section", "Project pages with photos", "Gallery & floor plans", "Call & WhatsApp enquiry", "Mobile-first responsive design"],
        bn: ["রিয়েল এস্টেট ওয়েবসাইট (স্ট্যাটিক বিল্ড)", "ফিল্টারসহ অ্যাপার্টমেন্ট সার্চ", "ফিচার্ড অ্যাপার্টমেন্ট সেকশন", "ছবিসহ প্রজেক্ট পেজ", "গ্যালারি ও ফ্লোর প্ল্যান", "কল ও WhatsApp এনকোয়ারি", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "hd-cover.webp",
        desktop: ["hd-cover.webp"],
        mobile: ["hd-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/hddl-website/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "boi-bazar-uttara",
      coverType: "typographic",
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
        bn: ["বাংলা বইয়ের মার্কেটপ্লেস", "বইয়ের সংখ্যাসহ ক্যাটাগরি ক্যাটালগ", "মাল্টি-সেলার স্টোরফ্রন্ট", "সার্চ, কার্ট ও উইশলিস্ট", "ছাড়ের ক্যাম্পেইন", "অর্ডার, ডেলিভারি ও রিটার্ন FAQ"]
      },
      summary: {
        en: "A Bengali online bookshop for new and used books in Uttara — fiction, non-fiction, academic, children's, self-help and comics from multiple sellers, with a Big Sale at 50% off.",
        bn: "উত্তরায় নতুন ও পুরাতন বইয়ের বাংলা অনলাইন বইয়ের দোকান — কথাসাহিত্য, নন-ফিকশন, অ্যাকাডেমিক, শিশুতোষ, আত্ম-উন্নয়ন ও কমিকস, একাধিক বিক্রেতার কাছ থেকে; বিগ সেলে ৫০% ছাড়।"
      },
      challenge: {
        en: "Book lovers in Uttara want new releases and rare old books in one place, at affordable prices — and a way to tell a trusted seller from a random listing.",
        bn: "উত্তরার বইপ্রেমীরা চান নতুন বই আর দুর্লভ পুরাতন বই এক জায়গায়, সাশ্রয়ী দামে — আর বিশ্বস্ত বিক্রেতা চেনার উপায়।"
      },
      approach: {
        en: "We organised the shop by reader: fiction (21 books), non-fiction (24), academic (20), children's (32), self-help (12) and comics (28), with named sellers — Novel Nest, Book Boulevard and Chapter Corner — plus search, cart, wishlist, 50% Big Sale and 25% clearance offers, and clear order, delivery and returns answers.",
        bn: "দোকান সাজিয়েছি পাঠক ধরে: কথাসাহিত্য (২১টি বই), নন-ফিকশন (২৪), অ্যাকাডেমিক (২০), শিশুতোষ (৩২), আত্ম-উন্নয়ন (১২) ও কমিকস (২৮); সাথে নামকরা বিক্রেতা — নভেল নেস্ট, বুক বুলেভার্ড ও চ্যাপ্টার কর্নার — আর সার্চ, কার্ট, উইশলিস্ট, ৫০% বিগ সেল ও ২৫% ক্লিয়ারেন্স অফার, সাথে অর্ডার, ডেলিভারি ও রিটার্নের স্পষ্ট উত্তর।"
      },
      deliverables: {
        en: ["Bengali book marketplace (static build)", "6 categories with book counts", "Multi-seller storefronts", "Search, cart & wishlist", "Big Sale (50% off) & clearance (25% off)", "Order, delivery & returns FAQ", "Mobile-first responsive design"],
        bn: ["বাংলা বইয়ের মার্কেটপ্লেস (স্ট্যাটিক বিল্ড)", "বইয়ের সংখ্যাসহ ৬টি ক্যাটাগরি", "মাল্টি-সেলার স্টোরফ্রন্ট", "সার্চ, কার্ট ও উইশলিস্ট", "বিগ সেল (৫০% ছাড়) ও ক্লিয়ারেন্স (২৫% ছাড়)", "অর্ডার, ডেলিভারি ও রিটার্ন FAQ", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "bb-cover.webp",
        desktop: ["bb-cover.webp"],
        mobile: ["bb-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/boi-bazar-uttara/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "ehat-bazar-bd",
      coverType: "typographic",
      client: "eHat Bazar BD",
      title: {
        en: "Online E-commerce Platform — Baby Care, Home & Fashion",
        bn: "অনলাইন ই-কমার্স প্ল্যাটফর্ম — বেবি কেয়ার, হোম ও ফ্যাশন"
      },
      industry: { en: "E-commerce — General Store", bn: "ই-কমার্স — জেনারেল স্টোর" },
      year: "2026",
      categories: ["ecom"],
      services: {
        en: ["E-commerce storefront", "Category catalogue", "New arrivals with discounts", "Product pages with pricing", "Order via call & WhatsApp"],
        bn: ["ই-কমার্স স্টোরফ্রন্ট", "ক্যাটাগরি ক্যাটালগ", "ছাড়সহ নতুন আগমন", "দামসহ প্রোডাক্ট পেজ", "কল ও WhatsApp-এ অর্ডার"]
      },
      summary: {
        en: "An online e-commerce platform from Chawk Bazar, Dhaka — baby dolna and bouncers, home appliances, fashion and health & beauty, with discounted new arrivals and direct ordering.",
        bn: "ঢাকার চকবাজারের অনলাইন ই-কমার্স প্ল্যাটফর্ম — বেবি দোলনা ও বাউন্সার, হোম অ্যাপ্লায়েন্স, ফ্যাশন ও হেলথ-বিউটি; ছাড়সহ নতুন আগমন আর সরাসরি অর্ডার।"
      },
      challenge: {
        en: "A general store with a wide, fast-changing range — from baby dolna to grinders — needed one shop window where every product shows its real price, its discount and how to order, without a complicated checkout.",
        bn: "বেবি দোলনা থেকে গ্রাইন্ডার পর্যন্ত বিস্তৃত, দ্রুত বদলানো রেঞ্জের জেনারেল স্টোরটির দরকার ছিল একটাই শপ উইন্ডো — যেখানে প্রতিটি প্রোডাক্টের আসল দাম, ছাড় আর অর্ডারের উপায় দেখা যায়, জটিল চেকআউট ছাড়াই।"
      },
      approach: {
        en: "We kept the shop simple and visual: categories up front (Women's Fashion, Home Appliance, Health and Beauty, baby care), new arrivals with strikethrough pricing — baby bouncer ৳1100 (was ৳1500), smart dolna from ৳1950, Silver Crest grinder ৳1080 (was ৳2700) — and ordering by phone or WhatsApp.",
        bn: "শপটি রাখা হয়েছে সহজ ও ভিজ্যুয়াল: সামনে ক্যাটাগরি (উইমেন্স ফ্যাশন, হোম অ্যাপ্লায়েন্স, হেলথ অ্যান্ড বিউটি, বেবি কেয়ার), ছাড়ের দামসহ নতুন আগমন — বেবি বাউন্সার ৳১১০০ (ছিল ৳১৫০০), স্মার্ট দোলনা ৳১৯৫০ থেকে, সিলভার ক্রেস্ট গ্রাইন্ডার ৳১০৮০ (ছিল ৳২৭০০) — আর ফোন বা WhatsApp-এ অর্ডার।"
      },
      deliverables: {
        en: ["E-commerce storefront", "Category catalogue (fashion, home, beauty, baby)", "New arrivals with discount pricing", "Product pages", "Phone & WhatsApp ordering", "Mobile-first responsive design"],
        bn: ["ই-কমার্স স্টোরফ্রন্ট", "ক্যাটাগরি ক্যাটালগ (ফ্যাশন, হোম, বিউটি, বেবি)", "ছাড়ের দামসহ নতুন আগমন", "প্রোডাক্ট পেজ", "ফোন ও WhatsApp অর্ডার", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "eb-cover.webp",
        desktop: ["eb-cover.webp"],
        mobile: ["eb-mobile.webp"]
      },
      liveUrl: "https://mdhemalakanda.github.io/ehatbazarbd/",
      note: {
        en: "Live project — visit the site.",
        bn: "লাইভ প্রজেক্ট — সাইটটি ভিজিট করুন।"
      }
    },
    {
      slug: "akta-live-insights",
      coverType: "typographic",
      client: "Akta Live Insights",
      title: {
        en: "Shopify App Site — Live Product Activity Insights",
        bn: "Shopify অ্যাপ সাইট — লাইভ প্রোডাক্ট অ্যাক্টিভিটি ইনসাইট"
      },
      industry: { en: "SaaS — Shopify App", bn: "SaaS — Shopify অ্যাপ" },
      year: "2026",
      categories: ["business-website"],
      services: {
        en: ["SaaS marketing site", "Features & how-it-works", "Installation guide", "Privacy & FAQ", "Documentation"],
        bn: ["SaaS মার্কেটিং সাইট", "ফিচার ও কীভাবে-কাজ-করে", "ইনস্টলেশন গাইড", "প্রাইভেসি ও FAQ", "ডকুমেন্টেশন"]
      },
      summary: {
        en: "The marketing site for Akta Live Insights, a Shopify app that turns live product views, cart additions and orders into honest, decision-ready numbers — real counts only, anonymous by design, live on store BRo2017.",
        bn: "Akta Live Insights-এর মার্কেটিং সাইট — Shopify অ্যাপ যা লাইভ প্রোডাক্ট ভিউ, কার্ট সংযোজন ও অর্ডারকে সৎ, সিদ্ধান্ত-নেওয়ার মতো সংখ্যায় বদলায় — শুধু আসল গণনা, ডিজাইনেই অ্যানোনিমাস; BRo2017 স্টোরে লাইভ।"
      },
      challenge: {
        en: "Shopify merchants want to know what shoppers are doing right now — but most live counters invent numbers. Akta needed a site that explains honest counting: real sessions with a live heartbeat, every metric time-stamped, nothing recorded without consent.",
        bn: "Shopify মার্চেন্টরা জানতে চান ক্রেতারা এখনই কী করছেন — কিন্তু বেশিরভাগ লাইভ কাউন্টার সংখ্যা বানায়। Akta-র দরকার ছিল এমন সাইট যা সৎ গণনা বোঝায়: লাইভ হার্টবিটসহ আসল সেশন, প্রতিটি মেট্রিকে সময়ের ছাপ, সম্মতি ছাড়া কিছুই রেকর্ড নয়।"
      },
      approach: {
        en: "We built a focused SaaS site — live counter, features, how it works, privacy, FAQ and docs — that leads with the honesty promise: real counts, never inflated; no shopper names, emails, addresses or IPs, ever; tracking gated by Shopify's Customer Privacy API; set up in about five minutes.",
        bn: "আমরা বানিয়েছি ফোকাসড SaaS সাইট — লাইভ কাউন্টার, ফিচার, কীভাবে কাজ করে, প্রাইভেসি, FAQ ও ডকস — যা সততার প্রতিশ্রুতি দিয়ে শুরু করে: আসল গণনা, কখনো বাড়িয়ে নয়; ক্রেতার নাম, ইমেইল, ঠিকানা বা IP কখনোই নয়; ট্র্যাকিং Shopify-এর Customer Privacy API দিয়ে নিয়ন্ত্রিত; সেটআপ প্রায় পাঁচ মিনিটে।"
      },
      deliverables: {
        en: ["SaaS marketing site", "Live counter & features sections", "How-it-works & installation guide", "Privacy-first messaging (anonymous, consent-gated)", "FAQ & documentation", "Mobile-first responsive design"],
        bn: ["SaaS মার্কেটিং সাইট", "লাইভ কাউন্টার ও ফিচার সেকশন", "কীভাবে-কাজ-করে ও ইনস্টলেশন গাইড", "প্রাইভেসি-ফার্স্ট বার্তা (অ্যানোনিমাস, সম্মতি-নিয়ন্ত্রিত)", "FAQ ও ডকুমেন্টেশন", "মোবাইল-ফার্স্ট রেসপনসিভ ডিজাইন"]
      },
      images: {
        cover: "ak-cover.webp",
        desktop: ["ak-cover.webp"],
        mobile: ["ak-mobile.webp"]
      },
      liveUrl: "https://product-customer-view-live.fly.dev",
      note: {
        en: "Live app — Published/Live on Shopify (store BRo2017); visit the site.",
        bn: "লাইভ অ্যাপ — Shopify-এ Published/Live (স্টোর BRo2017); সাইটটি ভিজিট করুন।"
      }
    }

  ],

  /* Homepage featured order (project slugs; first = strongest). 6 shown: 2 large + 4 small. */
  featuredOrder: ["design-decor", "dhaka-piles-care", "perbelo", "glassy-international", "equipments-parts", "skylark-education"],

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
    "nav.home": "হোম", "nav.services": "সার্ভিসসমূহ", "nav.work": "আমাদের কাজ",
    "nav.process": "প্রক্রিয়া", "nav.wa": "WhatsApp-এ কথা বলুন",
    "hero.trustProjects": "টি প্রজেক্ট সম্পন্ন", "hero.trustServices": "টি সার্ভিস",
    "hero.trustBilingual": "দ্বিভাষিক (বাংলা ↔ ইংরেজি)",
    "marquee.sr": "আমাদের সার্ভিসসমূহ",
    "sh.stack.eyebrow": "টেক স্ট্যাক", "sh.stack.title": "আমরা যা দিয়ে বানাই",
    "sh.stack.lead": "পরিচিত, পরীক্ষিত প্রযুক্তি — আপনার ব্যবসার জন্য যেটা ঠিক, সেটাই বেছে নিই।",
    "stack.web": "ওয়েবসাইট", "stack.ecom": "ই-কমার্স", "stack.apps": "অ্যাপস ও টুলস", "stack.design": "ডিজাইন",
    "wf.viewCaseShort": "কেস স্টাডি দেখুন", "sh.work.cta": "সব কাজ দেখুন",
    "svc.viewDetail": "বিস্তারিত দেখুন", "svc.collapse": "কম দেখান",
    "wp.searchPh": "প্রজেক্ট খুঁজুন — যেমন: ক্লিনিক, ক্যাটালগ…",
    "wp.searchLabel": "প্রজেক্ট খুঁজুন", "wp.showMore": "আরও দেখুন", "wp.showLess": "কম দেখান",
    "wp.noResults": "কোনো প্রজেক্ট পাওয়া যায়নি — অন্য শব্দে খুঁজে দেখুন।",
    "cp.prev": "আগের প্রজেক্ট", "cp.next": "পরের প্রজেক্ট", "cp.stack": "যা দিয়ে বানানো",
    "cp.coverTypo": "ডিজাইন করা কভার", "cp.coverPhoto": "প্রোডাক্ট ছবি", "cp.coverShot": "সাইটের স্ক্রিনশট",
    "nav.about": "আমাদের সম্পর্কে", "nav.contact": "যোগাযোগ",
    "nav.cta": "প্রজেক্ট নিয়ে কথা বলুন",
    "nav.menu": "মেনু", "nav.close": "বন্ধ করুন",
    "misc.backTop": "উপরে ফিরুন", "misc.skip": "সরাসরি কনটেন্টে যান",
    "noscript.note": "এই অংশটি দেখতে জাভাস্ক্রিপ্ট চালু করুন। যোগাযোগের তথ্য নিচে দেওয়া আছে।",

    /* hero */
    "hero.kicker": "বাংলাদেশি ব্যবসার জন্য ডিজিটাল পার্টনার",
    "hero.title": "আপনার ব্যবসার জন্য এমন ওয়েবসাইট — যা কাস্টমারের <em>আস্থা</em> অর্জন করে",
    "hero.lead": "আমরা ব্যবসায়ীদের জন্য প্রফেশনাল ওয়েবসাইট ডিজাইন ও তৈরি করি। সাধারণ ভাষায় কথা বলি, পরিষ্কার প্রক্রিয়ায় কাজ করি, আর তৈরি করি এমন সাইট — যা দেখে কাস্টমার আপনাকে সিরিয়াসলি নেয়।",
    "hero.cta1": "WhatsApp-এ কথা বলুন", "hero.cta2": "আমাদের কাজ দেখুন",
    "hero.m1": "ব্যবসা-ভিত্তিক পদ্ধতি", "hero.m2": "বাংলা ও ইংরেজি দুই ভাষায়",
    "hero.m3": "লঞ্চের পরেও সাপোর্ট", "hero.scroll": "স্ক্রল করুন",

    /* trust strip */
    "trust.t1": "বিজনেস ওয়েবসাইট", "trust.t2": "ই-কমার্স ক্যাটালগ", "trust.t3": "ওয়ার্ডপ্রেস",
    "trust.t4": "রিডিজাইন", "trust.t5": "দ্বিভাষিক সাইট", "trust.t6": "কেয়ার প্ল্যান",
    "trust.note": "স্পষ্ট প্রক্রিয়া · লিখিত কোটেশন · WhatsApp-এ সরাসরি যোগাযোগ",

    /* section heads (home) */
    "sh.svc.eyebrow": "সার্ভিস", "sh.svc.title": "যা যা করে দিই আপনার ব্যবসার জন্য",
    "sh.svc.lead": "প্রযুক্তির তালিকা নয় — প্রতিটি সার্ভিস একটি ব্যবসায়িক সমস্যার সমাধান।",
    "sh.svc.cta": "সব সার্ভিস বিস্তারিত দেখুন",
    "sh.work.eyebrow": "আমাদের কাজ", "sh.work.title": "কাজ কথা বলে — নিজেই দেখুন",
    "sh.work.lead": "সম্পন্ন প্রজেক্টের প্রেজেন্টেশন। প্রতিটি কেস স্টাডিতে আছে চ্যালেঞ্জ, পদ্ধতি আর ডেলিভারেবলের পূর্ণ বিবরণ।",
    "sh.why.eyebrow": "কেন আমরা", "sh.why.title": "ব্যবসায়ীরা আমাদের বেছে নেন যে কারণে",
    "sh.why.lead": "বড় কথা নয় — কাজ করার পদ্ধতিই আমাদের পরিচয়।",
    "sh.proc.eyebrow": "কর্মপ্রক্রিয়া", "sh.proc.title": "যোগাযোগের পর কী হয়?",
    "sh.proc.lead": "৬টি স্পষ্ট ধাপ — প্রতিটিতে আপনি জানবেন কী চলছে, পরের ধাপে কী হবে।",
    "sh.show.eyebrow": "শোকেস", "sh.show.title": "এক নজরে আমাদের তৈরি সাইট",
    "sh.show.caption": "স্ক্রিনশট: আমাদের সম্পন্ন প্রজেক্ট থেকে — ডেস্কটপ ও মোবাইল ভিউ।",
    "sh.faq.eyebrow": "সাধারণ প্রশ্ন", "sh.faq.title": "যা ব্যবসায়ীরা প্রায়ই জানতে চান",

    /* featured work labels */
    "lbl.client": "ক্লায়েন্ট", "lbl.industry": "সেক্টর", "lbl.year": "সাল",
    "lbl.services": "যা দিয়েছি", "wf.viewCase": "পূর্ণ কেস স্টাডি দেখুন",
    "wf.viewLive": "লাইভ সাইট দেখুন",

    /* why us */
    "why1.t": "ব্যবসা বোঝে, শুধু কোড নয়",
    "why1.d": "আমরা প্রথমে আপনার ব্যবসা, কাস্টমার আর লক্ষ্য বুঝি — তারপর সেই মতো সাইট বানাই। আপনাকে টেকনিক্যাল শব্দ শিখতে হবে না।",
    "why1.s": "পরামর্শ শুরু হয় আপনার ব্যবসার গল্প শোনা দিয়ে",
    "why2.t": "পরিষ্কার প্রক্রিয়া, লিখিত কোটেশন",
    "why2.d": "কাজ শুরুর আগেই জানবেন কী হচ্ছে, কত সময়, কত খরচ। লুকানো ধাপ বা চমকপ্রদ বিল নেই।",
    "why2.s": "লিখিত কোটেশন ও টাইমলাইন — যাচাই করে নিন",
    "why3.t": "মোবাইল-ফার্স্ট ডিজাইন",
    "why3.d": "আপনার কাস্টমার ফোন থেকেই আসবে। প্রতিটি পেজ আসল মোবাইল স্ক্রিনে বানিয়ে, পরীক্ষা করে দেখে ডেলিভারি দিই।",
    "why3.s": "৯টি ভিন্ন স্ক্রিন সাইজে পরীক্ষিত",
    "why4.t": "লঞ্চের পরেও আমরা আছি",
    "why4.d": "সাইট লাইভ হওয়াই শেষ নয়। আপডেট, প্রশ্ন, ছোট বদল — WhatsApp-এ এক মেসেজেই পৌঁছানো যায়।",
    "why4.s": "সাপোর্টই আমাদের কর্মপদ্ধতির অংশ",

    /* showcase */
    "show.t1": "হেলথকেয়ার", "show.t2": "ই-কমার্স ক্যাটালগ",

    /* CTA */
    "cta.title": "আসুন, আপনার ব্যবসার জন্য সেরা ডিজিটাল উপস্থিতি গড়ি",
    "cta.lead": "একটি ছোট কথোপকথনই যথেষ্ট — আপনার ব্যবসা, আপনার কাস্টমার আর আপনার লক্ষ্য জেনে আমরা পরামর্শ দেব। কোনো বাধ্যবাধকতা নেই।",
    "cta.b1": "প্রজেক্ট নিয়ে কথা বলুন", "cta.b2": "WhatsApp-এ মেসেজ",

    /* page heroes */
    "ph.services.title": "সার্ভিসসমূহ",
    "ph.services.lead": "প্রতিটি সার্ভিস একটি ব্যবসায়িক সমস্যার সমাধান — কী পাবেন, কেন দরকার, কী ফল আসবে, সব স্পষ্টভাবে।",
    "ph.work.title": "আমাদের কাজ",
    "ph.work.lead": "আমাদের তৈরি প্রজেক্টগুলো — কেস স্টাডিতে দেখুন চ্যালেঞ্জ, আমাদের পদ্ধতি আর ডেলিভারেবল।",
    "ph.about.title": "আমাদের সম্পর্কে",
    "ph.about.lead": "ছোট দল, বড় মান — ব্যবসা বোঝে এমন একটি ডিজিটাল পার্টনার।",
    "ph.contact.title": "যোগাযোগ করুন",
    "ph.contact.lead": "আপনার প্রজেক্ট নিয়ে কথা বলুন — WhatsApp-এ মেসেজ, ইমেইল, বা নিচের ফর্ম। বাংলা বা ইংরেজি, যেটুকু আরামদায়ক।",

    /* services page */
    "sp.includes": "এই সার্ভিসে যা যা থাকে",
    "sp.problem": "যে সমস্যা এটি সমাধান করে",
    "sp.outcome": "ব্যবসায়িক লাভ",
    "sp.detailCta": "এই সার্ভিস নিয়ে কথা বলুন",
    "sp.proc.eyebrow": "কর্মপ্রক্রিয়া", "sp.proc.title": "কাজের ধাপগুলো",
    "sp.proc.lead": "একই ৬-ধাপ প্রক্রিয়া প্রতিটি প্রজেক্টে — বড় হোক বা ছোট।",

    /* work page */
    "wp.filterAll": "সব কাজ",
    "wp.slotT": "এই পোর্টফোলিও প্রতিটি প্রজেক্টের সাথে বাড়ছে",
    "wp.slotD": "আমরা কেস স্টাডি প্রকাশ করি কাজ সম্পন্ন ও ক্লায়েন্টের অনুমতি পাওয়ার পর। আপনার প্রজেক্টটিই হতে পারে পরের।",
    "wp.slotCta": "আপনার প্রজেক্ট শুরু করুন",

    /* case study */
    "cp.overview": "প্রজেক্ট পরিচিতি", "cp.challenge": "ক্লায়েন্টের চ্যালেঞ্জ",
    "cp.approach": "আমাদের পদ্ধতি", "cp.deliverables": "যা যা ডেলিভারি দিয়েছি",
    "cp.shotsT": "প্রজেক্ট ওয়াকথ্রু", "cp.mobileT": "মোবাইল অভিজ্ঞতা",
    "cp.note": "নোট", "cp.related": "এটাও দেখুন",
    "cp.back": "সব কাজে ফিরুন", "cp.notFound": "এই প্রজেক্টটি পাওয়া যায়নি।",
    "cp.viewFull": "ছবি বড় করে দেখুন",

    /* about page */
    "abt1.t": "আমরা কারা",
    "abt1.d": "টপটেন একটি ডিজিটাল এজেন্সি — বাংলাদেশি ব্যবসার জন্য প্রফেশনাল ওয়েবসাইট বানাই। আমরা বিশ্বাস করি, একটি ভালো ওয়েবসাইট শুধু সুন্দর নয়; এটি কাস্টমারের আস্থা অর্জন করে, বিক্রি সহজ করে, আর ব্যবসার মালিকের গর্ব বাড়ায়।",
    "abt2.t": "আমাদের দর্শন",
    "abt2.d": "প্রযুক্তি সাধন, লক্ষ নয়। কাস্টমার জানে না HTML মানে কী — তার জানা দরকার শুধু, সাইট খুললে ব্যবসাটি বিশ্বাসযোগ্য লাগছে কি না। তাই আমরা প্রতিটি সিদ্ধান্ত সেই দৃষ্টিতেই নিই: এটি ব্যবসার কী লাভ দেবে?",
    "abt3.t": "ভালো ওয়েবসাইটের চারটি মাপকাঠি",
    "abt3.d1": "আস্থা — প্রথম ৫ সেকেন্ডেই দর্শক বুঝে যায় ব্যবসাটি সিরিয়াস কি না",
    "abt3.d2": "স্পষ্টতা — যে কেউ পড়ে বুঝতে পারে ব্যবসা কী করে, কীভাবে যোগাযোগ করবে",
    "abt3.d3": "গতি — ধীর সাইট কাস্টমার হারায়, বিশেষত মোবাইল ইন্টারনেটে",
    "abt3.d4": "মোবাইল অভিজ্ঞতা — বেশিরভাগ ভিজিটরই ফোন থেকে আসে",
    "abt4.t": "আমরা যেভাবে কাজ করি",
    "abt4.d": "ছোট, মনোযোগী দল — প্রতিটি প্রজেক্টে সরাসরি যোগাযোগ। মাঝখানে কোনো বিভাগ-বিভাগ খেলা নেই: যিনি আপনার কথা শোনেন, সেই একই মানুষ ডিজাইন করেন আর তৈরি করেন। বড় প্রমিশন নয় — কাজ করে দেখাই, ধাপে ধাপে আপনার অনুমোদনে।",
    "abt5.t": "আমাদের মূলনীতি",
    "abt5.v1": "সততা — যা পারি না, প্রমিশন করি না",
    "abt5.v2": "স্পষ্টতা — সাধারণ ভাষায় কথা, লিখিত কোটেশন",
    "abt5.v3": "যত্ন — বিস্তারিতে মনোযোগ, ছোট ভুলেও লজ্জা",
    "abt5.v4": "দীর্ঘমেয়াদি সম্পর্ক — লঞ্চ শেষ নয়, শুরু",

    /* contact page */
    "ct.wa.t": "WhatsApp-এ মেসেজ করুন",
    "ct.wa.d": "দ্রুততম উপায়। ব্যবসার নাম আর কী দরকার সেটুকু লিখে পাঠান — আমরা দেখে উত্তর দিই।",
    "ct.wa.b": "WhatsApp চালু করুন",
    "ct.mail.t": "ইমেইল পাঠান",
    "ct.mail.d": "বিস্তারিত লিখতে চাইলে ইমেইল ভালো — দলিল, ছবি বা লিংক সংযুক্ত করা যায়।",
    "ct.mail.b": "ইমেইল লিখুন",
    "ct.reply": "সাধারণত এক কর্মদিবসের মধ্যে উত্তর দিই।",
    "ct.form.t": "প্রজেক্ট এনকোয়ারি ফর্ম",
    "ct.form.d": "ফর্মটি পূরণ করলে আপনার তথ্য দিয়ে একটি রেডি মেসেজ তৈরি হবে — যা এক ক্লিকে WhatsApp বা ইমেইলে পাঠাতে পারবেন।",
    "f.name": "আপনার নাম *", "f.company": "প্রতিষ্ঠানের নাম",
    "f.email": "ইমেইল *", "f.phone": "ফোন / WhatsApp *",
    "f.service": "কোন সার্ভিস দরকার? *", "f.servicePick": "একটি বেছে নিন",
    "f.budget": "আনুমানিক বাজেট (ঐচ্ছিক)", "f.budgetPick": "এখনো ঠিক করিনি",
    "f.customBudget": "আপনার কাস্টম বাজেট লিখুন (টাকা)",
    "e.custom": "কাস্টম বাজেট সংখ্যায় লিখুন (টাকা)",
    "f.submitting": "জমা হচ্ছে...",
    "f.okTitle": "ধন্যবাদ!",
    "f.okMsg": "আপনার প্রজেক্টের তথ্য সফলভাবে জমা হয়েছে। আমরা শীঘ্রই আপনার সঙ্গে যোগাযোগ করব।",
    "f.errTitle": "জমা দেওয়া যায়নি",
    "f.errMsg": "দুঃখিত! আপনার তথ্য জমা দেওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
    "f.message": "প্রজেক্ট সম্পর্কে লিখুন *",
    "f.msgHint": "আপনার ব্যবসা, কী দরকার, কবে চান — যত খুঁটিনাটি পারেন লিখুন।",
    "f.submit": "মেসেজ তৈরি করুন",
    "f.privacy": "কোনো তথ্য সার্ভারে জমা হয় না — মেসেজটি আপনার নিজের WhatsApp/ইমেইল অ্যাপে তৈরি হয়, পাঠানোর আগে আপনি দেখে নিতে পারবেন।",
    "f.success.t": "মেসেজ প্রস্তুত!",
    "f.success.d": "নিচের যেকোনো একটি বাটনে ক্লিক করে পাঠিয়ে দিন:",
    "f.success.wa": "WhatsApp-এ পাঠান", "f.success.mail": "ইমেইলে পাঠান",
    "f.success.edit": "আবার সম্পাদনা করুন",
    "e.name": "অনুগ্রহ করে আপনার নাম লিখুন",
    "e.email": "সঠিক ইমেইল ঠিকানা দিন",
    "e.phone": "সঠিক ফোন নম্বর দিন",
    "e.service": "একটি সার্ভিস বেছে নিন",
    "e.message": "প্রজেক্ট সম্পর্কে অন্তত কয়েক লাইন লিখুন",

    /* footer */
    "foot.nav": "নেভিগেশন", "foot.svc": "সার্ভিস", "foot.contact": "যোগাযোগ",
    "foot.email": "ইমেইল", "foot.whatsapp": "WhatsApp",
    "foot.rights": "সর্বস্বত্ব সংরক্ষিত।",
    "foot.langs": "সাইটটি বাংলা ও ইংরেজি দুই ভাষায়",
    "misc.lang": "ভাষা",
    "aria.mainNav": "প্রধান নেভিগেশন",
    "aria.mobileNav": "মোবাইল নেভিগেশন",
    "wp.filterGroup": "প্রজেক্ট ফিল্টার",

    /* per-page <title> + meta description */
    "doc.title.home": "টপটেন — বাংলাদেশি ব্যবসার জন্য প্রফেশনাল ওয়েবসাইট | ডিজিটাল এজেন্সি",
    "doc.desc.home": "টপটেন ডিজিটাল এজেন্সি — বাংলাদেশি ব্যবসার জন্য প্রফেশনাল ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট। বিজনেস ওয়েবসাইট, ই-কমার্স ক্যাটালগ, ওয়ার্ডপ্রেস, রিডিজাইন। বাংলা ও ইংরেজি।",
    "doc.title.services": "সার্ভিসসমূহ — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.services": "বিজনেস ওয়েবসাইট, ওয়ার্ডপ্রেস, ই-কমার্স ক্যাটালগ, রিডিজাইন, মেইনটেন্যান্স, ল্যান্ডিং পেজ ও দ্বিভাষিক ওয়েবসাইট — ব্যবসায়িক লাভসহ বিস্তারিত।",
    "doc.title.work": "আমাদের কাজ — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.work": "টপটেনের সম্পন্ন প্রজেক্ট ও কেস স্টাডি — হেলথকেয়ার, ই-কমার্স ক্যাটালগ, দ্বিভাষিক ওয়েবসাইট। চ্যালেঞ্জ, পদ্ধতি ও ডেলিভারেবলসহ।",
    "doc.title.about": "আমাদের সম্পর্কে — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.about": "টপটেনের দর্শন ও কর্মপদ্ধতি — ব্যবসা বোঝে এমন ডিজিটাল পার্টনার। সৎ পরামর্শ, স্পষ্ট প্রক্রিয়া, মোবাইল-ফার্স্ট ডিজাইন।",
    "doc.title.contact": "যোগাযোগ — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.contact": "আপনার প্রজেক্ট নিয়ে কথা বলুন — WhatsApp, ইমেইল বা এনকোয়ারি ফর্ম। সাধারণত এক কর্মদিবসে উত্তর।",
    "doc.title.case": "কেস স্টাডি — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.case": "টপটেনের প্রজেক্ট কেস স্টাডি — ক্লায়েন্টের চ্যালেঞ্জ, আমাদের পদ্ধতি ও ডেলিভারেবলের পূর্ণ বিবরণ।"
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
    "wf.viewCaseShort": "Read the case study", "sh.work.cta": "See all work",
    "svc.viewDetail": "See details", "svc.collapse": "Show less",
    "wp.searchPh": "Search projects — e.g. clinic, catalogue…",
    "wp.searchLabel": "Search projects", "wp.showMore": "Show more", "wp.showLess": "Show less",
    "wp.noResults": "No projects found — try a different search.",
    "cp.prev": "Previous project", "cp.next": "Next project", "cp.stack": "Built with",
    "cp.coverTypo": "Designed cover", "cp.coverPhoto": "Product photos", "cp.coverShot": "Site screenshot",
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
    "sh.work.lead": "Selected completed projects. Each case study covers the challenge, our approach and what was delivered.",
    "sh.why.eyebrow": "Why Us", "sh.why.title": "Why business owners choose us",
    "sh.why.lead": "No big claims — the way we work is our identity.",
    "sh.proc.eyebrow": "Process", "sh.proc.title": "What happens after you contact us?",
    "sh.proc.lead": "Six clear steps — you always know what is happening and what comes next.",
    "sh.show.eyebrow": "Showcase", "sh.show.title": "Our builds at a glance",
    "sh.show.caption": "Screenshots from completed projects — desktop and mobile views.",
    "sh.faq.eyebrow": "FAQ", "sh.faq.title": "Questions business owners often ask",

    "lbl.client": "Client", "lbl.industry": "Industry", "lbl.year": "Year",
    "lbl.services": "Delivered", "wf.viewCase": "Read the full case study",
    "wf.viewLive": "View Live Site",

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

    "show.t1": "Healthcare", "show.t2": "E-commerce Catalogue",

    "cta.title": "Let's build your business its best digital presence",
    "cta.lead": "One short conversation is enough — we listen to your business, your customers and your goals, then advise. No obligation.",
    "cta.b1": "Discuss Your Project", "cta.b2": "Message on WhatsApp",

    "ph.services.title": "Services",
    "ph.services.lead": "Every service solves a business problem — what you get, why it matters, and what it delivers.",
    "ph.work.title": "Our Work",
    "ph.work.lead": "Projects we have built — case studies cover the challenge, our approach and the deliverables.",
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
    "wp.slotD": "We publish case studies once work is complete and the client approves. Your project could be the next one here.",
    "wp.slotCta": "Start your project",

    "cp.overview": "Overview", "cp.challenge": "The client's challenge",
    "cp.approach": "Our approach", "cp.deliverables": "What we delivered",
    "cp.shotsT": "Project walkthrough", "cp.mobileT": "The mobile experience",
    "cp.note": "Note", "cp.related": "Also see",
    "cp.back": "Back to all work", "cp.notFound": "That project could not be found.",
    "cp.viewFull": "View full size",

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
    "doc.desc.work": "Completed projects and case studies by TopTen — healthcare, e-commerce catalogue, bilingual websites. Challenge, approach and deliverables.",
    "doc.title.about": "About Us — TopTen Digital Agency",
    "doc.desc.about": "TopTen's philosophy and working method — a digital partner that understands business. Honest advice, clear process, mobile-first design.",
    "doc.title.contact": "Contact — TopTen Digital Agency",
    "doc.desc.contact": "Discuss your project — WhatsApp, email or the inquiry form. We usually reply within one working day.",
    "doc.title.case": "Case Study — TopTen Digital Agency",
    "doc.desc.case": "TopTen project case studies — the client's challenge, our approach, and what we delivered."
  };
})(window.TOPTEN);

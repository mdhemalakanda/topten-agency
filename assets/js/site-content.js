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
        bn: "হেভি ইকুইপমেন্ট পার্টস ডিস্ট্রিবিউটরের জন্য দ্বিভাষিক ক্যাটালগ সাইট"
      },
      industry: { en: "Industrial — Heavy Equipment Spare Parts", bn: "ইন্ডাস্ট্রিয়াল — হেভি ইকুইপমেন্ট স্পেয়ার পার্টস" },
      year: "2026",
      categories: ["business-website", "industrial", "bilingual"],
      services: {
        en: ["Bilingual catalogue (EN + Bangla)", "Brand catalogues: CTP, HANDOK, ITR, JIC", "Category-based product browsing", "Request-a-quote flow", "Company & contact pages"],
        bn: ["দ্বিভাষিক ক্যাটালগ (ইংরেজি + বাংলা)", "ব্র্যান্ড ক্যাটালগ: CTP, HANDOK, ITR, JIC", "ক্যাটাগরি-ভিত্তিক প্রোডাক্ট ব্রাউজিং", "রিকোয়েস্ট-আ-কোট ফ্লো", "কোম্পানি ও কন্টাক্ট পেজ"]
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
        bn: "ওয়ার্ডপ্রেসে এডিটরিয়াল স্কিনকেয়ার পাবলিকেশন"
      },
      industry: { en: "Beauty & Skincare — Content", bn: "বিউটি ও স্কিনকেয়ার — কনটেন্ট" },
      year: "2026",
      categories: ["business-website", "wordpress"],
      services: {
        en: ["WordPress design & development", "Custom Elementor layouts", "Editorial serif identity", "Blog & About structure", "On-site search", "Managed hosting setup"],
        bn: ["ওয়ার্ডপ্রেস ডিজাইন ও ডেভেলপমেন্ট", "কাস্টম Elementor লেআউট", "এডিটরিয়াল সেরিফ আইডেন্টিটি", "ব্লগ ও অ্যাবাউট স্ট্রাকচার", "সাইট-সার্চ", "ম্যানেজড হোস্টিং সেটআপ"]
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
        bn: "কমার্শিয়াল ইনস্যুরেন্স ব্রোকারেজের জন্য কর্পোরেট সাইট"
      },
      industry: { en: "Insurance — B2B Services", bn: "ইনস্যুরেন্স — বি২বি সার্ভিস" },
      year: "2026",
      categories: ["business-website", "corporate", "wordpress"],
      services: {
        en: ["WordPress corporate website", "Industries & approach pages", "Consultation request flow", "Dark cinematic art direction"],
        bn: ["ওয়ার্ডপ্রেস কর্পোরেট ওয়েবসাইট", "ইন্ডাস্ট্রিজ ও অ্যাপ্রোচ পেজ", "কনসালটেশন রিকোয়েস্ট ফ্লো", "ডার্ক সিনেমাটিক আর্ট ডিরেকশন"]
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
        bn: ["অনলাইন শপ (ওয়ার্ডপ্রেস + WooCommerce)", "ক্যাটাগরি নেভিগেশন: চোখ, ফেস, বডি, লিপস, স্কিন টাইপ, বেবি কেয়ার", "প্রোডাক্ট সার্চ", "কার্ট ও সাইন-ইন ফ্লো", "ব্র্যান্ড শোকেস (Missha, COSRX)", "বাংলা-ফার্স্ট স্টোরফ্রন্ট"]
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
        bn: "ঢাকার নির্মাণ সামগ্রী সরবরাহকারীর জন্য বাংলা-ফার্স্ট সাইট"
      },
      industry: { en: "Construction Materials & Engineering Services", bn: "নির্মাণ সামগ্রী ও প্রকৌশল সেবা" },
      year: "2026",
      categories: ["business-website", "industrial", "bilingual"],
      services: {
        en: ["Bangla-first business website", "Service pages: RAJUK/NHA support, electrical, sanitary-plumbing, CCTV", "Quote request + WhatsApp contact", "English version toggle", "Fast static build"],
        bn: ["বাংলা-ফার্স্ট বিজনেস ওয়েবসাইট", "সার্ভিস পেজ: RAJUK/NHA সহায়তা, ইলেকট্রিক্যাল, স্যানিটারি-প্লাম্বিং, CCTV", "কোট রিকোয়েস্ট + WhatsApp যোগাযোগ", "ইংরেজি ভার্সন টগল", "দ্রুত স্ট্যাটিক বিল্ড"]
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
        bn: "এসএসসি ও এইচএসসি শিক্ষার্থীদের ইংরেজি শেখার প্ল্যাটফর্ম"
      },
      industry: { en: "Education — English Learning", bn: "শিক্ষা — ইংরেজি শেখা" },
      year: "2026",
      categories: ["education", "business-website"],
      services: {
        en: ["Education platform design", "Section library: grammar, literature, academic, writing", "Board questions & admission resources", "On-site search", "Login / registration flow"],
        bn: ["এডুকেশন প্ল্যাটফর্ম ডিজাইন", "সেকশন লাইব্রেরি: গ্রামার, লিটারেচার, অ্যাকাডেমিক, রাইটিং", "বোর্ড প্রশ্ন ও ভর্তি রিসোর্স", "সাইট-সার্চ", "লগইন / রেজিস্ট্রেশন ফ্লো"]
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
        bn: "সারা দেশে ক্যাশ অন ডেলিভারিসহ বাংলা অনলাইন শপ"
      },
      industry: { en: "E-commerce — Mother & Baby, Lifestyle", bn: "ই-কমার্স — মাদার ও বেবি, লাইফস্টাইল" },
      year: "2026",
      categories: ["ecom", "bilingual"],
      services: {
        en: ["Bangla online shop", "Category catalogue with product counts", "Product search", "Track-order flow", "Cart + customer sign-up", "Hot deals section", "WhatsApp contact"],
        bn: ["বাংলা অনলাইন শপ", "প্রোডাক্ট কাউন্টসহ ক্যাটাগরি ক্যাটালগ", "প্রোডাক্ট সার্চ", "ট্র্যাক-অর্ডার ফ্লো", "কার্ট + কাস্টমার সাইন-আপ", "হট ডিলস সেকশন", "WhatsApp যোগাযোগ"]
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
        bn: "পোশাক ক্রয় প্রতিষ্ঠানের জন্য ওয়ার্ডপ্রেস ক্যাটালগ ও এনকোয়ারি সাইট"
      },
      industry: { en: "Apparel Buying House — Garments Export", bn: "পোশাক ক্রয় প্রতিষ্ঠান — গার্মেন্টস রপ্তানি" },
      year: "2026",
      categories: ["business-website", "ecom", "wordpress", "corporate"],
      services: {
        en: ["WordPress catalogue website", "38-product catalogue with categories & search", "Product enquiry flow", "Company profile & certifications", "Elementor-editable content", "Live chat"],
        bn: ["ওয়ার্ডপ্রেস ক্যাটালগ ওয়েবসাইট", "ক্যাটাগরি ও সার্চসহ ৩৮ প্রোডাক্টের ক্যাটালগ", "প্রোডাক্ট এনকোয়ারি ফ্লো", "কোম্পানি প্রোফাইল ও সার্টিফিকেশন", "Elementor দিয়ে এডিট করা যায় এমন কনটেন্ট", "লাইভ চ্যাট"]
      },
      images: {
        cover: "gi-cover.webp",
      },
      liveUrl: "https://glassyinternational.com/",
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
      images: {
        cover: "sg-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/signora-shop/",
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
      images: {
        cover: "kh-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/khanafa-restaurant/",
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
      images: {
        cover: "wm-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/whitemind-education/",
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
      images: {
        cover: "hd-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/hddl-website/",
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
      images: {
        cover: "bb-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/boi-bazar-uttara/",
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
      images: {
        cover: "eb-cover.webp",
      },
      liveUrl: "https://mdhemalakanda.github.io/ehatbazarbd/",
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
      images: {
        cover: "ak-cover.webp",
      },
      liveUrl: "https://product-customer-view-live.fly.dev",
    },

  ],

  /* Homepage featured order (project slugs; first = strongest). 5 shown: 2 large + 3 small. */
  featuredOrder: ["design-decor", "perbelo", "glassy-international", "equipments-parts", "skylark-education"],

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
    "sh.work.cta": "সব কাজ দেখুন",
    "svc.viewDetail": "বিস্তারিত দেখুন", "svc.collapse": "কম দেখান",
    "wp.searchPh": "প্রজেক্ট খুঁজুন — যেমন: ক্যাটালগ, রেস্টুরেন্ট…",
    "wp.searchLabel": "প্রজেক্ট খুঁজুন", "wp.showMore": "আরও দেখুন", "wp.showLess": "কম দেখান",
    "wp.noResults": "কোনো প্রজেক্ট পাওয়া যায়নি — অন্য শব্দে খুঁজে দেখুন।",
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
    "sh.work.lead": "সম্পন্ন প্রজেক্টগুলো — প্রতিটি প্রজেক্টের লাইভ সাইট ঘুরে দেখুন।",
    "sh.why.eyebrow": "কেন আমরা", "sh.why.title": "ব্যবসায়ীরা আমাদের বেছে নেন যে কারণে",
    "sh.why.lead": "বড় কথা নয় — কাজ করার পদ্ধতিই আমাদের পরিচয়।",
    "sh.proc.eyebrow": "কর্মপ্রক্রিয়া", "sh.proc.title": "যোগাযোগের পর কী হয়?",
    "sh.proc.lead": "৬টি স্পষ্ট ধাপ — প্রতিটিতে আপনি জানবেন কী চলছে, পরের ধাপে কী হবে।",
    "sh.show.eyebrow": "শোকেস", "sh.show.title": "এক নজরে আমাদের তৈরি সাইট",
    "sh.show.caption": "স্ক্রিনশট: আমাদের সম্পন্ন প্রজেক্ট থেকে — ডেস্কটপ ও মোবাইল ভিউ।",
    "sh.faq.eyebrow": "সাধারণ প্রশ্ন", "sh.faq.title": "যা ব্যবসায়ীরা প্রায়ই জানতে চান",

    /* featured work labels */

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

    /* CTA */
    "cta.title": "আসুন, আপনার ব্যবসার জন্য সেরা ডিজিটাল উপস্থিতি গড়ি",
    "cta.lead": "একটি ছোট কথোপকথনই যথেষ্ট — আপনার ব্যবসা, আপনার কাস্টমার আর আপনার লক্ষ্য জেনে আমরা পরামর্শ দেব। কোনো বাধ্যবাধকতা নেই।",
    "cta.b1": "প্রজেক্ট নিয়ে কথা বলুন", "cta.b2": "WhatsApp-এ মেসেজ",

    /* page heroes */
    "ph.services.title": "সার্ভিসসমূহ",
    "ph.services.lead": "প্রতিটি সার্ভিস একটি ব্যবসায়িক সমস্যার সমাধান — কী পাবেন, কেন দরকার, কী ফল আসবে, সব স্পষ্টভাবে।",
    "ph.work.title": "আমাদের কাজ",
    "ph.work.lead": "আমাদের তৈরি প্রজেক্টগুলো — প্রতিটি প্রজেক্টের লাইভ সাইট ঘুরে দেখুন।",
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
    "wp.slotCta": "আপনার প্রজেক্ট শুরু করুন",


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
    "doc.desc.work": "টপটেনের সম্পন্ন প্রজেক্ট — ই-কমার্স ক্যাটালগ, দ্বিভাষিক ওয়েবসাইট, বিজনেস ওয়েবসাইট। প্রতিটি প্রজেক্টের লাইভ সাইট দেখুন।",
    "doc.title.about": "আমাদের সম্পর্কে — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.about": "টপটেনের দর্শন ও কর্মপদ্ধতি — ব্যবসা বোঝে এমন ডিজিটাল পার্টনার। সৎ পরামর্শ, স্পষ্ট প্রক্রিয়া, মোবাইল-ফার্স্ট ডিজাইন।",
    "doc.title.contact": "যোগাযোগ — টপটেন ডিজিটাল এজেন্সি",
    "doc.desc.contact": "আপনার প্রজেক্ট নিয়ে কথা বলুন — WhatsApp, ইমেইল বা এনকোয়ারি ফর্ম। সাধারণত এক কর্মদিবসে উত্তর।",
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

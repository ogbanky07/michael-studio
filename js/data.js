/* ==========================================================
   MICHAEL STUDIO - SITE CONTENT
   Edit this file to change text, services, projects and links.
   You do not need to touch the other files for normal updates.
   ========================================================== */
window.SITE = {
  /* ---------- CONTACT ----------
     These two are filled in. Change them here if they ever change.
     whatsapp: country code + number, digits only, no + and no spaces.
               Nigeria example: "2348012345678"
     email:    the address you want clients to write to.           */
  whatsapp: "2347025728028",
  email: "kchorlleyxz@gmail.com",

  /* ---------- BOOK A CALL (calendar) ----------
     days: which days you take calls (0 = Sunday ... 6 = Saturday)
     from / to: your hours in Lagos time (24 hour clock), slot: minutes per call
     noticeHours: how far ahead someone must book. weeks: how far ahead the calendar shows. */
  booking: { offset: 1, tzName: "Lagos time", days: [0, 1, 2, 3, 4, 5, 6], from: 0, to: 24, slot: 30, noticeHours: 2, weeks: 6 },

  /* ---------- HERO ROLES (typing effect) ---------- */
  roles: [
    "Full Stack Developer",
    "WordPress & E-commerce Expert",
    "AI & LLM Solutions Builder",
    "Book Launch & Author Marketing",
    "Social Media Management",
    "Go-to-Market Strategist"
  ],

  /* ---------- FIND ME ONLINE (only links you fill in will show) ---------- */
  profiles: [
    { name: "Fiverr",   url: "", icon: "briefcase" },
    { name: "Upwork",   url: "", icon: "briefcase" },
    { name: "Facebook", url: "", icon: "user" },
    { name: "TikTok",   url: "", icon: "phone" }
  ],

  /* ---------- CV (put the PDF in assets/, then write its path here) ---------- */
  cv: "",

  /* ---------- NUMBERS ----------
     Check these against your own records and change any you are not happy to defend. */
  stats: [
    { value: 98, suffix: "+", label: "Projects delivered" },
    { value: 10, suffix: "+", label: "Countries worked with" },
    { value: 55, suffix: "", label: "Skills & services offered" }
  ],

  /* ---------- WHY WORK WITH ME ---------- */
  why: [
    { icon: "chat",   title: "You talk to me, not a middle man", text: "The person reading your message is the person doing the work. Nothing gets passed along and lost." },
    { icon: "check",  title: "You know the price and the date", text: "We settle what you are getting and when, before I start. No invoice ever shows up as a surprise." },
    { icon: "layers", title: "The whole job, one person", text: "Site, store, launch, press, social. When it is all with me, there is nobody left to blame." },
    { icon: "zap",    title: "Built for the phone first", text: "Most of your visitors are on a phone, often on a slow connection. That is who I build for." },
    { icon: "search", title: "Google can read it from day one", text: "Clean structure, proper headings, real speed work. Not something bolted on three months later." },
    { icon: "star",   title: "I will tell you when not to spend", text: "If a thing is not worth building, or you already have something that works, I say so. I would rather keep the client." }
  ],

  /* ---------- WAYS TO WORK TOGETHER ---------- */
  ways: [
    { icon: "briefcase", title: "Fixed-price project", text: "One price, one job, agreed up front. A website, a store, a launch campaign. You know the number before we start.",
      points: ["Clear scope and delivery date", "Progress updates along the way", "Best for new builds and redesigns"] },
    { icon: "zap", title: "Hourly or part-time", text: "You buy a block of my time for fixes, new features or a short push. Good when the work is real but hard to pin down.",
      points: ["Flexible hours", "Good for fixes and add-ons", "Easy to start and easy to pause"] },
    { icon: "star", title: "Launch campaign", text: "The full run. The site, the assets, the press, the tour, and the weeks after release when most launches go quiet.",
      points: ["Built for books and product launches", "Press, media kit and social", "One plan, one person running it"] },
    { icon: "layers", title: "Monthly retainer", text: "I look after what is already live. Updates, speed, security, small changes, and someone who knows the project.",
      points: ["Updates and small changes", "Speed, security and bug fixes", "One person who knows your project"] }
  ],

  /* ---------- SERVICES ---------- */
  services: [
    {
      icon: "layout",
      title: "Website Design & Development",
      group: "build",
      text: "Business, service and portfolio websites on WordPress, Wix and Squarespace, or in custom code. Responsive, quick to load and easy for you to manage yourself.",
      tags: ["WordPress", "Elementor", "Divi", "Wix", "Squarespace"]
    },
    {
      icon: "bag",
      title: "E-commerce & Online Stores",
      group: "build",
      text: "Shopify, BigCommerce, WooCommerce and print-on-demand stores designed to turn visitors into buyers, with a short path from browsing to checkout.",
      tags: ["Shopify", "BigCommerce", "WooCommerce", "Print on demand"]
    },
    {
      icon: "zap",
      title: "AI & LLM Solutions",
      group: "build",
      text: "AI chat assistants, smart search, content tools and automations built into your product or your day-to-day workflow so the repetitive work stops being yours.",
      tags: ["AI", "LLM", "Chat assistants", "Automation"]
    },
    {
      icon: "pen",
      title: "Book PR & Press Releases",
      group: "launch",
      text: "Press releases written and distributed, media lists built, journalists and podcast hosts pitched, and coverage chased until it lands.",
      tags: ["Press releases", "Media outreach", "Distribution", "Podcast pitching"]
    },
    {
      icon: "grid",
      title: "Press Kits & Media Kits",
      group: "launch",
      text: "A complete author or brand media kit: bios at three lengths, story angles, suggested interview questions, headshots and cover assets, laid out properly.",
      tags: ["Media kit", "Press kit", "Author bio", "Story angles"]
    },
    {
      icon: "star",
      title: "Book Launch Strategy",
      group: "launch",
      text: "A launch run from end to end. Timeline, pre-order push, ARC reader campaign, release-day plan, book signings and the weeks that follow.",
      tags: ["Launch plan", "Pre-order", "ARC campaign", "Book signings"]
    },
    {
      icon: "home",
      title: "Author Websites & Book Pages",
      group: "launch",
      text: "A website built around the book: the story, the pre-order, the tour dates, the media room and the sign-up, all in one place a journalist can actually use.",
      tags: ["Author website", "Book landing page", "Media room", "Tour page"]
    },
    {
      icon: "phone",
      title: "Book Trailers & Promo Video",
      group: "launch",
      text: "Cinematic book trailers, teasers, audiobook promos and short vertical video cut for TikTok, Reels and Shorts.",
      tags: ["Book trailer", "Teaser", "Reels", "TikTok"]
    },
    {
      icon: "trend",
      title: "Social Media Management",
      group: "launch",
      link: "social.html",
      text: "Monthly content plans, captions, posts, short videos, scheduling and replies on Instagram, TikTok, Facebook, YouTube and LinkedIn. For authors, coaches and businesses.",
      tags: ["Instagram", "TikTok", "Facebook", "YouTube", "LinkedIn"]
    },
    {
      icon: "sliders",
      title: "Go-to-Market & Automation",
      group: "launch",
      text: "Customer acquisition strategy for a new product, CRM setup and automation in HubSpot, and community platforms on Whop, Circle, Skool or Discord.",
      tags: ["Go-to-market", "HubSpot", "CRM", "Whop", "Circle", "Skool"]
    },
    {
      icon: "search",
      title: "SEO, Speed & UI/UX Design",
      group: "build",
      text: "Faster load times, search-friendly pages, and interfaces that look sharp and are easy to use, from web pages to marketing graphics.",
      tags: ["SEO", "Speed", "Core Web Vitals", "UI/UX", "Graphics"]
    },
    {
      icon: "check",
      title: "Registration & Booking Sites",
      group: "build",
      text: "Event sign-ups, ticketing, class bookings and member registration, with the payment gateway wired in and the confirmation emails working.",
      tags: ["Registration", "Ticketing", "Payments", "Confirmation emails"]
    },
    {
      icon: "layers",
      title: "Community Platforms",
      group: "build",
      text: "Paid communities and course areas set up properly on Whop, Circle, Skool or Discord, with the tiers, the onboarding and the automations done.",
      tags: ["Whop", "Circle", "Skool", "Discord", "Memberships"]
    },
    {
      icon: "chat",
      title: "Audiobook Production",
      group: "launch",
      text: "Narrator casting and auditions, recording, editing, mastering to retail spec, and the upload to the audiobook stores. Or an AI narration if the budget is tight.",
      tags: ["Narrator casting", "Recording", "Mastering", "Audiobook upload"]
    },
    {
      icon: "home",
      title: "Book Tours & Author Events",
      group: "launch",
      text: "The whole tour handled. Venues found and negotiated, dates locked in writing, permits and insurance filed, registration page built, and the room filled on the day.",
      tags: ["Venue booking", "Permits", "Insurance", "Registration", "Signings"]
    },
    {
      icon: "phone",
      title: "Radio, Podcast & TV Booking",
      group: "launch",
      text: "Hosts and producers pitched, interviews booked, and you briefed beforehand with the questions, the stories and the lines worth repeating.",
      tags: ["Radio", "Podcasts", "Interview prep", "Talking points"]
    },
    {
      icon: "trend",
      title: "Press Release Distribution",
      group: "launch",
      text: "Not just writing it. Built media lists, newswire distribution, direct pitches to named journalists, and the follow-up that turns a send into coverage.",
      tags: ["Newswire", "Media lists", "Journalist pitching", "Follow-up"]
    },
    {
      icon: "pen",
      title: "Corporate PR & Thought Leadership",
      group: "launch",
      text: "Company announcements, funding news, product launches and founder bylines, written so an editor can run them with barely a change.",
      tags: ["Corporate PR", "Announcements", "Bylines", "Editing"]
    },
    {
      icon: "bag",
      title: "Ebooks, Workbooks & Lead Magnets",
      group: "launch",
      text: "Designed ebooks, workbooks, planners and free guides that give something real away and bring you email addresses in return.",
      tags: ["Ebooks", "Workbooks", "Planners", "Lead magnets", "Canva"]
    },
    {
      icon: "phone",
      title: "Faceless YouTube & Video Editing",
      group: "launch",
      text: "A faceless channel set up end to end, or your footage cut into shorts with subtitles, b-roll and hooks that hold people past the first three seconds.",
      tags: ["YouTube", "Shorts", "Subtitles", "Editing", "AI avatars"]
    },
    {
      icon: "search",
      title: "Market Research & Audits",
      group: "launch",
      text: "Before you spend money: who the buyers really are, what competitors charge, where the gaps sit, and an honest audit of what you already have.",
      tags: ["Market research", "Competitor audit", "Positioning", "B2B leads"]
    }
  ],

  /* ---------- PACKAGES ----------
     >>> PUT YOUR PRICES IN. <<<
     Leave a price empty and the card simply says "Price on request",
     which is fine, but a number on the page wins you more jobs.
     group: build | launch                                            */
  packages: [
    {
      group: "build", name: "Starter Site", price: "",
      best: "A new business that needs to exist online",
      points: ["Up to 5 pages", "Mobile and tablet ready", "Contact form and WhatsApp button", "Basic SEO setup", "2 rounds of changes"],
      time: "About 1 week"
    },
    {
      group: "build", name: "Business Site", price: "", popular: true,
      best: "An established business losing leads to a tired site",
      points: ["Up to 12 pages", "Custom design, not a template", "Speed and Core Web Vitals work", "Blog or news section", "Google Analytics and Search Console", "4 rounds of changes"],
      time: "2 to 3 weeks"
    },
    {
      group: "build", name: "Online Store", price: "",
      best: "Selling products and taking payments",
      points: ["Shopify, WooCommerce or BigCommerce", "Up to 50 products loaded", "Payment and shipping set up", "Abandoned cart emails", "Training so you can add products yourself"],
      time: "2 to 4 weeks"
    },
    {
      group: "build", name: "Custom Website Build", price: "",
      best: "A website with features nobody sells off the shelf",
      points: ["Scoped and quoted properly first", "Custom features and integrations", "Backend, database and APIs where needed", "Built in stages you can see"],
      time: "Quoted per project"
    },
    {
      group: "launch", name: "Press Push", price: "",
      best: "You have news and nobody has heard it",
      points: ["One press release written", "Media list built for your subject", "Newswire distribution", "20 direct journalist pitches", "Follow-up for 2 weeks"],
      time: "About 2 weeks"
    },
    {
      group: "launch", name: "Launch Campaign", price: "", popular: true,
      best: "A book or product with a real release date",
      points: ["Full media kit", "3 press releases across the campaign", "Advance reader or beta campaign", "Podcast and radio pitching", "Social media content for 8 weeks", "A dated plan you can actually follow"],
      time: "8 to 12 weeks"
    },
    {
      group: "launch", name: "Full Author Launch", price: "",
      best: "The whole thing, from manuscript to tour",
      points: ["Everything in Launch Campaign", "Author website and book page", "Book trailer, wide and vertical", "Audiobook production", "Amazon and KDP listing built", "Multi-city tour: venues, permits, insurance, registration"],
      time: "4 to 6 months"
    },
    {
      group: "launch", name: "Monthly Social", price: "",
      best: "You need to post consistently and you will not",
      points: ["Content plan each month", "12 to 20 posts created", "Scheduling handled", "Community replies and DMs", "Monthly report on what worked"],
      time: "Rolling monthly"
    }
  ],

  /* ---------- INDUSTRIES ---------- */
  industries: [
    { icon: "briefcase", name: "Legal & professional", note: "Law firms, consultants, accountants" },
    { icon: "home",      name: "Home & trade services", note: "Tree care, building, cleaning, repairs" },
    { icon: "star",      name: "Health & wellness", note: "Clinics, supplements, natural products" },
    { icon: "zap",       name: "Fitness & studios", note: "Gyms, classes, trainers, cycling" },
    { icon: "bag",       name: "Food & hospitality", note: "Restaurants, cafes, ordering and delivery" },
    { icon: "user",      name: "Faith & community", note: "Churches, charities, member groups" },
    { icon: "pen",       name: "Authors & publishing", note: "Memoir, self-help, fiction, indie presses" },
    { icon: "grid",      name: "E-commerce & retail", note: "Fashion, eyewear, print on demand" },
    { icon: "layers",    name: "Coaching & courses", note: "Memberships, communities, digital products" },
    { icon: "code",      name: "Startups", note: "Websites, launch plans, investor decks" },
    { icon: "chat",      name: "Events", note: "Registration, ticketing, conferences" },
    { icon: "trend",     name: "Property & local", note: "Agencies, listings, local service businesses" }
  ],

  /* ---------- HOW I COMPARE ---------- */
  compare: {
    cols: ["Michael Studio", "A typical agency", "The cheapest bid"],
    rows: [
      { label: "Who you actually talk to", v: ["The person building it", "An account manager", "Whoever picks up"] },
      { label: "Marketing and press included", v: [true, "Costs extra", false] },
      { label: "Price for the same website", v: ["One fair quote", "Three to five times more", "Cheap, then rebuilt later"] },
      { label: "You own the files and logins", v: [true, "Sometimes", "Often not"] },
      { label: "Speaks to you in plain English", v: [true, "Depends on the day", "Barely"] },
      { label: "Still there in six months", v: [true, "If you are on retainer", false] },
      { label: "Will tell you not to spend", v: [true, false, false] }
    ]
  },

  /* ---------- CODE STACK (shown on the Building page) ---------- */
  stack: [
    { group: "Languages",  items: ["JavaScript", "TypeScript", "HTML5", "CSS3 / Sass", "PHP", "SQL"] },
    { group: "Frontend",   items: ["React", "Tailwind", "Bootstrap", "Vanilla JS"] },
    { group: "Backend",    items: ["Node.js", "Express", "REST APIs", "MySQL", "Firebase", "Webhooks", "Auth & roles"] },
    { group: "Commerce",   items: ["Stripe", "PayPal", "Paystack", "Flutterwave", "WooCommerce", "Shopify Liquid"] },
    { group: "AI",         items: ["OpenAI API", "Claude API", "Chat assistants", "RAG search", "Prompt design", "Automations"] },
    { group: "Workflow",   items: ["Git & GitHub", "cPanel & hosting", "Domains & DNS", "Migrations", "Backups", "Speed tuning"] }
  ],

  /* ---------- WHAT YOU GET EVERY TIME ---------- */
  trust: [
    { icon: "chat",  title: "One person, start to finish", text: "The person who quotes you is the person who builds it and the person who answers when something breaks." },
    { icon: "check", title: "Revisions included", text: "Changes inside the agreed scope are part of the price. You are not billed for getting it right." },
    { icon: "user",  title: "You own everything", text: "Files, accounts, logins and source code are yours on delivery. Nothing is held hostage." },
    { icon: "zap",   title: "Replies within a day", text: "Usually much sooner. You will never be left wondering whether the message arrived." },
    { icon: "star",  title: "Quiet about your work", text: "Happy to sign an NDA. Nothing goes in the portfolio without your say so." },
    { icon: "bag",   title: "Payment? Just ask", text: "Message me on WhatsApp or email and we will agree how you would like to pay before any work starts." }
  ],

  /* ---------- BOOK & AUTHOR SERVICES (own section) ---------- */
  book: [
    { icon: "pen",   title: "Press releases", text: "Written to a newsroom standard and sent to the outlets that actually cover your subject." },
    { icon: "grid",  title: "Press & media kits", text: "Bios, angles, interview questions, headshots and cover files, ready for any journalist who asks." },
    { icon: "star",  title: "Launch campaigns", text: "A dated plan from pre-order to release week to the tour, with someone running it." },
    { icon: "home",  title: "Author websites", text: "Your book, your tour dates and your media room on a site built to convert readers." },
    { icon: "phone", title: "Book trailers", text: "Cinematic trailers and short vertical cuts made for BookTok, Reels and Shorts." },
    { icon: "user",  title: "ARC reader campaigns", text: "Advance readers recruited and managed so reviews are waiting on release day." },
    { icon: "chat",  title: "Podcast & interview booking", text: "Hosts pitched, bookings chased, and you briefed before you go on air." },
    { icon: "bag",   title: "Amazon & KDP listings", text: "Metadata, categories, keywords and a book listing built to be found." },
    { icon: "chat",  title: "Audiobook production", text: "Narrator cast, recorded, mastered to retail spec and uploaded for you." },
    { icon: "home",  title: "Book tours", text: "Venues, dates, permits, insurance and a registration page people actually use." },
    { icon: "phone", title: "Radio & TV booking", text: "Interviews booked, and you briefed before the microphone goes on." },
    { icon: "trend", title: "Newswire distribution", text: "Media lists built and the release sent where your readers already are." },
    { icon: "layout", title: "Book formatting", text: "Print interior and ebook files laid out to spec so nothing gets rejected." },
    { icon: "star",  title: "Author brand identity", text: "Your bio, your look and your voice, consistent everywhere a reader finds you." }
  ],

  /* ---------- PROCESS ---------- */
  process: [
    { title: "We talk it through", text: "You tell me what you are trying to do. I ask the awkward questions now, so they do not become problems later.", get: ["A clear plan in writing", "A fixed price and a date", "Honest advice on what to skip"] },
    { title: "You see it before I build it", text: "Structure and screens first. It is much cheaper to move things around at this stage than after it is coded.", get: ["Structure and screens to react to", "Changes made before any code"] },
    { title: "I build it", text: "You get updates as it comes together, not silence followed by a big reveal you cannot change.", get: ["Updates you can actually open", "A working preview link"] },
    { title: "We break it on purpose", text: "Phone, tablet, desktop, slow connection, every form, every link. Then it goes live.", get: ["Phone, tablet and desktop checks", "Forms, links and payments tested"] },
    { title: "I stay reachable", text: "Something stops working two months later? Message me. I am not going to pretend I do not know the project.", get: ["Replies when something breaks", "Files, logins and source code handed over"] }
  ],

  /* ---------- PROJECTS ----------
     filter: web | mobile | wordpress | book | growth | design  (a project can have several)
     url: add a live link to show a "View live site" button            */
  projects: [
    {
      title: "Alevon Green Tree Services",
      shot: "assets/sites/alevon.webp",
      label: "Live client site · United States",
      filters: ["web", "wordpress"],
      colors: ["#10b981", "#065f46"],
      icon: "layout",
      text: "A tree trimming services page built in Divi for a local service business, written and structured to bring in quote requests from search.",
      tags: ["WordPress", "Divi", "Local service", "SEO"],
      url: "https://alevongreen.com/services/tree-trimming/"
    },
    {
      title: "The Empowerment Queen",
      shot: "assets/sites/queen.webp",
      label: "Author website · memoir launch",
      filters: ["web", "book"],
      colors: ["#c8820b", "#7c2d12"],
      icon: "star",
      text: "The home for an empowerment author and speaker. Her memoir, book tour and signings, media page, bookings, blog and shop all sit in one site, so a reader, a journalist or an event host can each find what they came for.",
      tags: ["Author website", "Memoir launch", "Book tour", "Media page", "Shop"],
      url: "https://www.theempowermentqueen.org/"
    },
    {
      title: "Memoir Book Trailer",
      label: "Book trailer · 2 min video",
      filters: ["book", "design"],
      colors: ["#1e2a5e", "#0b1030"],
      icon: "phone",
      poster: "assets/mujiba-trailer-poster.webp",
      video: "assets/mujiba-trailer.mp4",
      text: "A two-minute cinematic trailer for a memoir. Slow, warm scenes, a title card, a narrated story and an end card with the cover, the formats and the book's web address, made to run on YouTube, social media and the author's own site.",
      tags: ["Book trailer", "Cinematic", "Video", "Book launch"]
    },
    {
      title: "PeptiKing",
      shot: "assets/sites/peptiking.webp",
      label: "Online store · built with Next.js",
      filters: ["web"],
      colors: ["#0ea5e9", "#0c4a6e"],
      icon: "bag",
      text: "A custom-coded online store for laboratory supplies. Products are sorted by category, shoppers can check out as a guest or sign in to an order dashboard, each product links to its lab report, and shipping rules change by country. An interactive 3D vial viewer lets buyers compare products.",
      tags: ["Next.js", "E-commerce", "Custom build", "3D viewer"],
      url: "https://peptiking.com/"
    },
    {
      title: "DIFC Court Lawyers",
      shot: "assets/sites/difc.webp", host: "difccourtlawyers.com",
      label: "Speed optimization · Dubai, UAE",
      filters: ["web", "wordpress"],
      colors: ["#0ea5e9", "#0c4a6e"],
      icon: "zap",
      text: "WordPress speed and Core Web Vitals work for a Dubai law firm, cutting load time on a heavy site without changing how it looks.",
      tags: ["WordPress", "Speed", "Core Web Vitals", "Legal"]
    },
    {
      title: "Robin Hood Mortgages",
      shot: "assets/sites/robinhood.webp",
      label: "Mortgage broker website · Nottingham, UK",
      filters: ["web"],
      colors: ["#0f766e", "#134e4a"],
      icon: "layout",
      text: "A first-time buyer page for a mortgage broker in Nottingham. It puts the phone number up front, walks buyers through the ten steps from the first call to getting the keys, and ends with an appointment request form, so a nervous first-time buyer can see what happens next and book a call.",
      tags: ["Service page", "Mortgage broker", "Appointment form", "UK"],
      url: "https://robinhoodmortgages.co.uk/first-time-buyer/"
    },
    {
      title: "Kanny's Restaurant & Lounge",
      shot: "assets/sites/kannys.webp",
      label: "Restaurant website · Dallas, USA",
      filters: ["web"],
      colors: ["#16a34a", "#14532d"],
      icon: "layout",
      text: "A website for a Nigerian restaurant and lounge in Dallas. Visitors can see the menu, order online or call to order, check the opening hours and send a reservation request.",
      tags: ["Restaurant", "Online ordering", "Menu", "USA"],
      url: "https://kannysrestaurant.com/"
    },
    {
      title: "Proactive Care Services",
      shot: "assets/sites/proactive.webp",
      label: "Care provider website · Kent, UK",
      filters: ["web"],
      colors: ["#2f7a56", "#14392b"],
      icon: "layout",
      text: "A website for a children's home and 16+ supported accommodation in Kent. It explains the two services, sets out the four steps a social worker follows to make a referral, and gives people a clear way to make an enquiry.",
      tags: ["Care provider", "Referral steps", "Careers", "UK"],
      url: "https://proactivecareservicesltd.co.uk/"
    },
    {
      title: "Arise and Shine Group",
      shot: "assets/sites/ariseshine.webp",
      label: "Care services website · London, UK",
      filters: ["web"],
      colors: ["#1e3a8a", "#172554"],
      icon: "layout",
      text: "A website for a UK care provider offering personal care, supported living and live-in care. It shows how care starts in four steps, lets people book an appointment, and gives job seekers a place to send their CV.",
      tags: ["Care services", "Appointment booking", "Job applications", "UK"],
      url: "https://ariseandshinegroupsltd.co.uk/"
    },
    {
      title: "Best Handz Professionals",
      shot: "assets/sites/besthandz.webp",
      label: "AV consulting website · Fort Worth, USA",
      filters: ["web"],
      colors: ["#d99a2b", "#1c1917"],
      icon: "layout",
      text: "A website for an audiovisual consulting firm in Fort Worth, Texas. It covers AV installation, equipment rental, home cinema setup and audio production, with a gallery, a projects page and a quote button.",
      tags: ["AV consulting", "Gallery", "Quote button", "USA"],
      url: "https://besthandzpro.com/"
    },
    {
      title: "Breath Communications",
      shot: "assets/sites/breath.webp",
      label: "Engineering company website · Lagos, Nigeria",
      filters: ["web"],
      colors: ["#84cc16", "#14403a"],
      icon: "layout",
      text: "A website for a power engineering company in Lagos and Abuja that sells, installs and services generators. It lists the services, products and engine brands, and makes it easy to request a quote or call an engineer.",
      tags: ["Engineering", "Products", "Quote requests", "Nigeria"],
      url: "https://www.breathcommsltd.com/"
    },
    {
      title: "Skypole Window Cleaning",
      shot: "assets/sites/skypole.webp",
      label: "Window cleaning website · Toronto, Canada",
      filters: ["web"],
      colors: ["#0ea5e9", "#075985"],
      icon: "layout",
      text: "A website for a window cleaning company in Toronto. The front page puts a free quote form beside the headline, then shows reviews, services, how the process works, recent projects and common questions.",
      tags: ["Quote form", "Services", "Reviews", "Canada"],
      url: "https://skypole.ca/"
    },
    {
      title: "KHA by Pancha Elements",
      label: "Go-to-market strategy · India",
      filters: ["growth"],
      colors: ["#f59e0b", "#78350f"],
      icon: "trend",
      text: "A customer acquisition plan for a premium Ayurveda brand: who to reach first, through which channels, and what the first hundred customers should cost.",
      tags: ["Go-to-market", "Acquisition", "Premium brand"]
    },
    {
      title: "Core de Tour",
      label: "Social media management · United States",
      filters: ["growth"],
      colors: ["#ec4899", "#831843"],
      icon: "trend",
      text: "Ongoing social media management across three connected fitness brands, with monthly content, scheduling and community replies handled end to end.",
      tags: ["Social media", "Content", "Scheduling", "Fitness"]
    },
    {
      title: "Memoir Launch Campaign",
      label: "Full book launch · in progress",
      filters: ["book", "growth"],
      colors: ["#7c5cff", "#312e81"],
      icon: "star",
      text: "A complete author launch run end to end: press releases, media kit, author website, book trailer, podcast and radio booking, and a four-city book tour with venues, permits and insurance.",
      tags: ["Book PR", "Media kit", "Book tour", "Radio", "Author website"]
    },
    {
      title: "Author Press & Media Kit",
      label: "Press kit design",
      filters: ["book", "design"],
      colors: ["#c8820b", "#78350f"],
      icon: "grid",
      text: "An eight-page author media kit with bios at three lengths, four story angles, suggested interview questions, coverage history and downloadable assets.",
      tags: ["Media kit", "Author bio", "Story angles", "Design"]
    },
    {
      title: "German ARC Reader Campaign",
      label: "Advance reader campaign · Germany",
      filters: ["book", "growth"],
      colors: ["#64748b", "#1e293b"],
      icon: "user",
      text: "An advance reader copy campaign for a German-language teen self-help book, recruiting and managing reviewers ahead of an Amazon.de release.",
      tags: ["ARC campaign", "Amazon.de", "Reviews"]
    },
    {
      title: "VansCare Supplements",
      label: "E-commerce page",
      filters: ["web"],
      colors: ["#f97316", "#be123c"],
      icon: "bag",
      text: "A supplement product page built around a Subscribe and Save offer to encourage repeat orders.",
      tags: ["Product page", "Subscribe & Save", "E-commerce"]
    },
    {
      title: "COREX Fitness",
      label: "Landing page",
      filters: ["web", "design"],
      colors: ["#ef4444", "#7f1d1d"],
      icon: "zap",
      text: "A bold landing page for a fitness gym, designed to make joining the simplest thing on the screen.",
      tags: ["Landing page", "Fitness", "Conversion"]
    },
    {
      title: "FreshBox Food Ordering",
      label: "Restaurant website",
      filters: ["web"],
      colors: ["#84cc16", "#365314"],
      icon: "bag",
      text: "A restaurant and food ordering website with a clear menu and an ordering flow that takes three taps.",
      tags: ["Restaurant", "Online ordering", "Menu"]
    },
    {
      title: "Richardson SDA Church",
      label: "Community website",
      filters: ["web"],
      colors: ["#38bdf8", "#1e3a8a"],
      icon: "home",
      text: "A welcoming church website with service times, events and clear information for visitors and members.",
      tags: ["Community", "Events", "Church"]
    },
    {
      title: "Startup Investor Pitch Deck",
      label: "Presentation design",
      filters: ["design"],
      colors: ["#3b82f6", "#1e3a8a"],
      icon: "pen",
      text: "A business strategy and startup investor pitch deck in a clean blue design, built to be read in a room.",
      tags: ["Pitch deck", "Design", "Investor"]
    }
  ],

  /* ---------- WEBSITE PLATFORMS ----------
     These show as a grid in the Toolbox section.
     Delete any you would rather not offer. */
  platforms: [
    { name: "WordPress",   note: "Business &amp; blog sites" },
    { name: "Elementor",   note: "Page builder" },
    { name: "Divi",        note: "Page builder" },
    { name: "Wix",         note: "Fast small-business sites" },
    { name: "Squarespace", note: "Clean brand sites" },
    { name: "Webflow",     note: "Designer-grade builds" },
    { name: "Framer",      note: "Modern animated sites" },
    { name: "Kajabi",      note: "Courses &amp; memberships" },
    { name: "Shopify",     note: "Online stores" },
    { name: "BigCommerce", note: "Larger catalogs" },
    { name: "WooCommerce", note: "Stores on WordPress" },
    { name: "Ghost",       note: "Publishing &amp; newsletters" },
    { name: "Figma",       note: "Design &amp; prototypes" },
    { name: "Custom code", note: "When a builder is not enough" }
  ],

  /* ---------- TOOLBOX ---------- */
  tools: [
    "WordPress", "Elementor", "Divi", "Wix", "Squarespace", "Webflow",
    "Framer", "Kajabi", "Ghost", "WooCommerce", "Shopify", "BigCommerce",
    "JavaScript", "HTML & CSS",
    "REST APIs", "AI / LLM", "HubSpot", "Figma", "Canva",
    "SEO", "Core Web Vitals", "UI/UX",
    "Press & Media Kits", "Book Trailers", "TikTok & Reels"
  ],

  /* ---------- REVIEWS ----------
     Add REAL client reviews here. Copy this format for each one.
     While this list is empty, the site shows a link to your
     freelance profile instead, so no fake reviews appear.

     { name: "Client name", service: "Project type", stars: 5, text: "Their review text.", short: "Shorter version for the moving wall (optional).", photo: "img/client-name.jpg" }
     (photo and short are optional. Without a photo the card shows their first letter.)
     These 28 are Fiverr reviews, copied from screenshots. Names are first letters only.
  */
  reviews: [
    { name: "thanhxuanwaca", service: "Book launch · Fiverr", stars: 5, text: "This is my second project with Michael, and I am more than happy with the results. He is so talented and cares a lot about the success of his clients. I will return again for my third book. He is a huge asset to self-publishing authors. If you are publishing your book, you need to work with Michael if you want your book launch a success." },
    { name: "Lucas M.", service: "Website · Fiverr", stars: 5, text: "I'm extremely happy with the work! The communication was excellent, the freelancer was very professional, responsive and attentive to every detail. The website looks great, all my requirements were met, and the whole process was smooth and straightforward." },
    { name: "Todd", service: "Fiverr", stars: 5, text: "Working with Michael was a wonderful experience. He brought professionalism, creativity, and a strong attention to detail to every part of the project. Michael took the time to understand my goals and delivered high-quality work that exceeded my expectations. His communication was clear, timely, and thoughtful, making collaboration smooth and stress-free. I truly appreciate his dedication and would be happy to work with hier again. Highly recommended!", short: "Working with Michael was a wonderful experience. He brought professionalism, creativity, and a strong attention to detail to every part of the project. … His communication was clear, timely, and thoughtful, making collaboration smooth and stress-free." },
    { name: "kendall1976", service: "Press release · Fiverr", stars: 5, text: "My Press Release pushed further than expected. Will use again." },
    { name: "scsinter611", service: "Website · Fiverr", stars: 5, text: "Most developers I spoke with either didn't take the time to understand the business or wanted to drop us into a generic template. … He has a real eye for design, and he thinks about how a visitor moves through the site, not just how it looks in a screenshot. … The technical side was just as solid: the site loads fast, works cleanly on mobile, and he took care of the SEO fundamentals without me having to ask. … I'll be back for the next project." },
    { name: "thedar71", service: "Website · Fiverr", stars: 5, text: "I love working with Michael! He is so good with communication and totally understands my vision. He is SO creative! I couldn't be happier with Michael's work. I am very, very pleased with my website and Michael's work. Give him a try...he's wonderful!" },
    { name: "binxingeorgia", service: "Book launch · Fiverr", stars: 5, text: "I very much appreciated Michael's responsiveness. He provided insightful data and recommendations about how to launch and promote my new book." },
    { name: "keishadawn", service: "Letterhead design · Fiverr", stars: 5, text: "Excellent understanding and patience of our needs with the updated letterhead. He identified the correct fonts, excellent understanding of spacing, and was quick on delivery. We are now back to our standard of excellence! Thank you!" },
    { name: "ok 1586", service: "Fiverr", stars: 4, text: "Great experience. Michael listened to my request promptly, understood my needs, and delivered exactly what I needed on time. I am so happy with the quality of the work. Highly recommended!" },
    { name: "teopopescu", service: "Website · Fiverr", stars: 5, text: "Excellent experience working with this developer. Communication was clear, professional and consistent throughout the project. He understood what we wanted, paid attention to the details and was always willing to make adjustments to ensure the final result matched our expectations. The quality of work was very good, turnaround was efficient and the overall process was smooth from start to finish. Would definitely recommend him to anyone looking for a reliable website developer. Looking forward to working together again on future projects!", short: "Communication was clear, professional and consistent throughout the project. … The quality of work was very good, turnaround was efficient and the overall process was smooth from start to finish. Would definitely recommend him to anyone looking for a reliable website developer." },
    { name: "saulsberry19", service: "Book launch · Fiverr", stars: 5, text: "Quick turnaround and detailed recommendations to successfully launch my new book." },
    { name: "jumpingjac1", service: "Fiverr", stars: 5, text: "Working with Michael was a great experience. He was professional, patient, creative, and very attentive to my needs. He provided exceptional insights and delivered exactly what I needed. I am truly impressed with his work. Communication was smooth throughout the process, and he consistently went above and beyond. I'll definitely work with him again and highly recommend his services. Thank you, Michael!", short: "Working with Michael was a great experience. He was professional, patient, creative, and very attentive to my needs. … Communication was smooth throughout the process, and he consistently went above and beyond. … Thank you, Michael!" },
    { name: "jscott1157", service: "Book promotion · Fiverr", stars: 5, text: "Michael really knows his stuff. No wonder he's a Fiverr fave. He saved me a lot of trouble by sharing his expertise in a systematic, simple way that I could execute. He was, for me anyway, readily available for questions and gave me a very full package with which to promote my book. I'm most grateful. It would have taken me weeks to figure all this out and I wouldn't have done as good a job.", short: "Michael really knows his stuff. No wonder he's a Fiverr fave. He saved me a lot of trouble by sharing his expertise in a systematic, simple way that I could execute. … I'm most grateful." },
    { name: "kallyttt", service: "Website · Fiverr", stars: 5, text: "Did an amazing job. Helped throughout every aspect of the way since I didn't know much. Delivered an impeccable site. Highly recommend!" },
    { name: "jamesdj", service: "Fiverr", stars: 5, text: "Great experience. Michael took the time to answer my questions and delivered exactly what I was looking for. Highly recommended!" },
    { name: "paulprifti", service: "Author services · Fiverr", stars: 5, text: "Yet another superb delivery from Michael. Dealing with first time authors is not easy. However, Michael made the whole process simple, easy and effortless. I will use his services again." },
    { name: "hendale", service: "Website · Fiverr", stars: 5, text: "He did an excellent job on my website and delivered exactly what I asked for. He listened carefully to my ideas, followed my vision, and made the website look professional, clean, and well organized. Communication was great, and he was patient with the changes and details I requested throughout the project. I am very happy with the final result. Everything was completed the way I wanted, and I truly appreciate the quality of his work, attention to detail, and professionalism. I would definitely work with him again and recommend him to anyone looking for a reliable website developer.", short: "He did an excellent job on my website and delivered exactly what I asked for. He listened carefully to my ideas, followed my vision, and made the website look professional, clean, and well organized. … I would definitely work with him again." },
    { name: "Ad1st", service: "Website · Fiverr", stars: 5, text: "I'm so pleased with the fast website I found and like my everything. Michael is extremely responsive and helpful. I'll be back for more! Thanks so much!" },
    { name: "Anna Rhodes", service: "Book website · Fiverr", stars: 5, text: "Excelente trabajo. Michael entendió lo que quería desde el primer mensaje y entregó antes de la fecha acordada. Hizo los ajustes solicitados el mismo día. Comunicación clara y muy profesional. Lo recomiendo para cualquiera que necesite una página para su libro." },
    { name: "lifechoreo", service: "Self-publishing · Fiverr", stars: 5, text: "I appreciated Michael's knowledge, efficiency, and willingness to answer my questions. Although I had a book traditionally published before, I have never self-published, which was an entirely different experience. He answered all of my questions, giving me advice but never being bossy or condescending. The value of his knowledge and of his work was exceptional. Highly recommend.", short: "I appreciated Michael's knowledge, efficiency, and willingness to answer my questions. … He answered all of my questions, giving me advice but never being bossy or condescending. … Highly recommend." },
    { name: "andreas_sallor", service: "Funnel add-on · Fiverr", stars: 5, text: "The funnel add-on was exactly what I needed. Michael created a waitlist landing page with countdown and Mailchimp Integration. I already have people signing up before my course even launches. For just $5, It gave me a strong start to my marketing. Highly recommend his add-on service." },
    { name: "thomasstuljf459", service: "Website · Fiverr", stars: 5, text: "Good and fast service an super good quality of work. Happy with the site. More projects in the future for sure!" },
    { name: "Chris", service: "Fiverr", stars: 5, text: "Awesome work and detailed which was very helpful. Highly recommend. Will return for more work and will refer others !" },
    { name: "Maverick J", service: "Book launch funnel · Fiverr", stars: 5, text: "The book launch funnel add-on was perfect for my project. Michael created a countdown page with a signup form that parents loved. It connected directly to my email list and helped me collect subscribers before launch. For just $5 extra, it gave me a strong launch strategy. Very happy with the results.", short: "The book launch funnel add-on was perfect for my project. Michael created a countdown page with a signup form that parents loved. … Very happy with the results." },
    { name: "egle_juknaite", service: "Fiverr", stars: 5, text: "True expert in the field and amazing to work with. Not only provided all of the services as advertised but went beyond to tailor the work for the specific needs of my case. Recommend and will come back for my future projects." },
    { name: "mrmatrixfitness", service: "Website · Fiverr", stars: 4, text: "Great Job. I would recommend Michael to anyone needing a website. Crisp, clean, flow's and delivery's on the CTA." },
    { name: "mericstarr", service: "Fiverr", stars: 4, text: "I am very grateful for the excellence that you put into this work. I may have to do a revision or come back to you but I would!" },
    { name: "kate_thomas26", service: "Fiverr", stars: 3, text: "Delivery was timely" }
  ],

  /* ---------- FAQ ---------- */
  faqs: [
    {
      q: "What do you actually do?",
      a: "Two things, and they go together. I build the thing, so websites and online stores. Then I launch it, so press, media kits, social media and the plan for getting your first customers or readers. Most people only do one half of that, which is why projects stall."
    },
    {
      q: "Can you handle a whole book launch?",
      a: "Yes, and I mean the whole thing. Press releases, media kit, author website, audiobook, book trailer, advance reader campaign, podcast and radio booking, your Amazon listing, and the tour itself down to the venue contracts, the permits and the insurance. One plan, one person running it, one person to call."
    },
    {
      q: "What do you build with?",
      a: "For websites I use WordPress with Elementor or Divi, plus Wix and Squarespace. For stores, Shopify, BigCommerce and WooCommerce. For custom features, JavaScript."
    },
    {
      q: "How long does a project take?",
      a: "Depends what it is. A landing page can be a few days. A bigger site or store is weeks. A book launch runs for months, because it is tied to your publication date and you cannot rush a journalist. Whatever it is, you get a date before I start, and I tell you early if anything threatens it."
    },
    {
      q: "Can you redesign my existing website?",
      a: "Yes, and this is a lot of my work. Send the link and say what is bothering you. I will go through it properly and tell you what I would change, what I would leave alone, and what is not worth paying anybody to fix."
    },
    {
      q: "Do you work with clients outside your country?",
      a: "Nearly all of it is. I have delivered for clients in the United States, the United Arab Emirates, India, Australia, Germany and Portugal. We work over WhatsApp, email and calls, and I work around your hours, not mine."
    },
    {
      q: "How do we get started?",
      a: "Message me on WhatsApp or fill in the form. Tell me what you are trying to do, even roughly. You get back clear next steps and an honest idea of time and cost, not a brochure."
    },
    {
      q: "Can you do the audiobook as well?",
      a: "Yes. I can cast a narrator and run auditions, or arrange an AI narration if the budget is tight. Either way it gets recorded, edited, mastered to the retail spec and uploaded, so you are not left with a folder of audio files and no idea what to do with them."
    },
    {
      q: "What does a book tour actually involve?",
      a: "More than people expect. Finding venues that fit the book, getting the date confirmed in writing, the permits, the certificate of insurance, a registration page people can actually use, the press around it, and someone chasing all of it. That is the part I handle so you can turn up and be the author."
    },
    {
      q: "Do you offer support after launch?",
      a: "Yes. Fixes, small updates, keeping things running. Some clients call me when they need me, others keep me on monthly. Either is fine."
    }
  ]
};

// Single source of truth for site-wide constants. See AGENTS.md for the verified facts.

export const site = {
  name: "Lexnnovation Studios",
  shortName: "Lexnnovation",
  url: "https://lexnnovation.com",
  tagline: "Software Development & AI Automation Studio",
  description:
    "Lexnnovation Studios is a software development & AI automation studio in Ghana. Our flagship product, Reciva AI, is an AI receptionist that chats with your customers on WhatsApp, qualifies them, and captures every lead, so you never miss a sale.",
  email: "hello@lexnnovation.com",
  phoneDisplay: "+233 20 823 3500",
  phoneCompact: "+233208233500",
  phoneObfuscated: "+23320XXXXXXX",
  whatsapp: "https://wa.me/233208233500",
  location: "Accra, Ghana",
  founder: "Alex Teye Larweh",
};

// Flagship product brand.
export const product = {
  name: "Reciva AI",
  category: "WhatsApp AI Receptionist",
  subtitle: "Your WhatsApp AI Receptionist",
  tagline: "Never miss a customer again.",
  description:
    "Reciva AI is a WhatsApp AI receptionist that chats with your customers, answers their questions, qualifies them, and captures every lead, 24/7, in your brand's voice.",
};

export const reciaFeatures = [
  {
    icon: "receptionist",
    title: "AI receptionist",
    body: "Greets, answers, and guides every customer like a trained front-desk agent, automatically.",
  },
  {
    icon: "whatsapp",
    title: "WhatsApp-first",
    body: "Built for the channel your customers already use. No new app to install. They just message you.",
  },
  {
    icon: "sparkles",
    title: "Smart & human-like",
    body: "Replies feel natural and on-brand, not robotic, powered by the latest AI.",
  },
  {
    icon: "lead",
    title: "Captures every lead",
    body: "Qualifies each enquiry and saves the lead to your database, so nothing slips through.",
  },
  {
    icon: "calendar",
    title: "Bookings & appointments",
    body: "Collects the details and books appointments straight from the chat.",
  },
  {
    icon: "chart",
    title: "Insights & analytics",
    body: "See every lead and conversation, so you always know what's working.",
  },
];

// Short, honest trust signals — no fabricated logos or metrics.
export const trustBadges = [
  "WhatsApp-native",
  "Replies 24/7",
  "Captures every lead",
  "Qualifies every enquiry",
  "Books appointments",
  "No app to install",
  "Sounds human, on-brand",
  "Built in Ghana",
];

// What Reciva AI does — 3-up summary (icons from components/Icons.js).
export const whatItDoes = [
  {
    icon: "whatsapp",
    title: "Chats & answers",
    body: "Greets every customer on WhatsApp and answers their questions naturally, in your brand's voice. No app to install.",
  },
  {
    icon: "lead",
    title: "Qualifies & captures leads",
    body: "Asks the right questions, qualifies the enquiry, and saves the lead to your database so nothing slips through.",
  },
  {
    icon: "receptionist",
    title: "Notifies you instantly",
    body: "Saves the lead and alerts you in real time that a new customer is waiting for your follow-up.",
  },
];

// Who it's for — niche-agnostic use cases (no invented clients).
export const useCases = [
  { icon: "lead", title: "Real estate", body: "Qualify buyers and renters by budget, location, and timeline, and capture every enquiry before they message the next agent." },
  { icon: "chart", title: "Retail & vendors", body: "Answer product, price, and availability questions instantly, and turn DMs into orders and leads." },
  { icon: "calendar", title: "Clinics & services", body: "Handle bookings and FAQs around the clock so the front desk never misses a patient or client." },
  { icon: "sparkles", title: "Agencies & studios", body: "Greet inbound leads, screen them, and hand you only the conversations worth your time." },
];

// Why Reciva AI — value pillars.
export const valuePillars = [
  { title: "Never miss a lead", body: "Every customer gets an instant reply, day or night. No missed message means no missed sale." },
  { title: "Sounds human, on-brand", body: "Reciva AI is AI-led, not a robotic form. Replies feel natural and match your business's voice." },
  { title: "On the channel they already use", body: "No new app, no website detour. Customers just message your WhatsApp like they always do." },
];

// FAQ — real answers; data questions link to the legal pages.
export const faqs = [
  {
    q: "How does Reciva AI work?",
    a: "A customer messages your WhatsApp number. Reciva AI chats with them, answers questions about your business, qualifies the enquiry, and captures the lead, then notifies you that a new lead is saved and waiting for your follow-up. All automatically, 24/7.",
  },
  {
    q: "Do I need to install another app?",
    a: "No. Reciva AI works right inside WhatsApp, the app your customers already use. There's nothing new for you or them to download or learn.",
  },
  {
    q: "Can Reciva AI be trained on my products and services?",
    a: "Yes. We configure Reciva AI with your pricing, catalog, FAQs, and anything else customers usually ask, so it answers the way someone from your own team would.",
  },
  {
    q: "How long does setup take?",
    a: "Most businesses are up and running within a few days. We set Reciva AI up with your pricing, FAQs, and business details so it's ready to chat with customers from day one.",
  },
  {
    q: "Can I take over a conversation from Reciva AI?",
    a: "Yes, you're always in control. Pause Reciva AI at any time to step in yourself, then switch it back on whenever you're ready. The conversation picks up exactly where it left off.",
  },
  {
    q: "What happens if Reciva AI doesn't know the answer?",
    a: "It won't guess. If a customer asks something it can't answer, or asks to speak to a person, Reciva AI hands the conversation to your team instead of leaving them without a reply.",
  },
  {
    q: "Which businesses is it for?",
    a: "Any business that gets customer enquiries on WhatsApp: real estate, retail and vendors, clinics and services, agencies, and more. Reciva AI is configured to your business, so it fits your niche.",
  },
  {
    q: "Does it sound robotic?",
    a: "No. Reciva AI is AI-led and answers naturally in your brand's voice, while still reliably collecting the details you need to follow up and close.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. We're transparent about what we store and how. See our Privacy Policy and Data Deletion pages for full details and how to request deletion.",
  },
];

// Primary call to action: opens a WhatsApp chat with us, pre-filled. This site is
// marketing only; it never links to the Reciva product or its backend.
export const getStartedUrl = `${site.whatsapp}?text=${encodeURIComponent("Hi, I'd like to get started with Reciva AI.")}`;

export const navLinks = [
  { label: "Features", href: "/#reciva" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Use cases", href: "/#use-cases" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Data Deletion", href: "/data-deletion" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "X", icon: "x", href: "https://x.com/lexnnovation" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/alexander-teye/" },
];

// Analytics IDs — not secrets (visible in every page's source), so kept here
// alongside the other public constants rather than in env vars.
export const analytics = {
  gaId: "G-45F8XF0GD3",
  clarityId: "xz337qlvc8",
};

// ---------------------------------------------------------------------------
// /meta-business-support — campaign landing page for the free Meta Business
// Verification offer. Deliberately absent from navLinks: traffic arrives from
// influencer and partner links, not from site navigation.
// ---------------------------------------------------------------------------

// Query string must precede the hash, or the fragment becomes "reciva?utm_source=…"
// and matches no element — the jump silently fails and GA never sees the params.
const internalCampaign =
  "utm_source=meta-business-support&utm_medium=internal&utm_campaign=meta-support";

export const metaSupport = {
  recivaHref: `/?${internalCampaign}#reciva`,
  recivaHowItWorksHref: `/?${internalCampaign}#how-it-works`,

  help: [
    {
      icon: "shield",
      title: "Meta Business Portfolio setup",
      body: "Get your Business Portfolio created and structured properly from the start, with the right assets connected.",
    },
    {
      icon: "lead",
      title: "Business information review",
      body: "We check your business name, address, and contact details for the mismatches that most often hold applications up.",
    },
    {
      icon: "check",
      title: "Verification readiness",
      body: "Walk through what Meta looks for before you apply, so you're not guessing at requirements.",
    },
    {
      icon: "document",
      title: "Document preparation guidance",
      body: "Understand which business documents are typically accepted and how to present them clearly.",
    },
    {
      icon: "help",
      title: "Common verification issues",
      body: "Stuck on a rejection or an error you don't understand? We help you work out what went wrong and what to try next.",
    },
    {
      icon: "whatsapp",
      title: "WhatsApp Business Platform readiness",
      body: "Get set up to use WhatsApp properly for customer enquiries once your business is verified.",
    },
  ],

  audience: [
    "Ecommerce businesses",
    "Online vendors",
    "Restaurants",
    "Travel companies",
    "Car rental companies",
    "Real estate businesses",
    "Training businesses",
    "Service businesses",
    "SMEs running Facebook or Instagram ads",
    "Businesses taking enquiries on WhatsApp",
  ],

  // What Reciva does, in business language — no AI jargon on this page.
  recivaBenefits: [
    "Respond to customers instantly, at any hour",
    "Answer the questions you get asked over and over",
    "Explain your products, services, and pricing",
    "Qualify potential customers before they reach you",
    "Collect names, numbers, and what each person needs",
    "Capture what the customer is actually interested in",
    "Hand the conversation to your team when it matters",
    "Keep replying after you've closed for the day",
  ],

  faqs: [
    {
      q: "Is Meta Business Verification guaranteed?",
      a: "No. Lexnnovation provides setup, preparation, and guidance, but Meta makes the final approval decision. We help you put your best application forward. We don't control the outcome.",
    },
    {
      q: "Is the support really free?",
      a: "Yes. The initial Meta Business Verification setup and guidance offered through this campaign is free, with nothing to pay and no card required.",
    },
    {
      q: "Do I have to subscribe to Reciva AI?",
      a: "No. The free Meta support does not require a Reciva AI subscription, and you're welcome to take the help and stop there.",
    },
    {
      q: "Why is Lexnnovation offering this for free?",
      a: "We build WhatsApp and AI tools for businesses, so helping businesses get their Meta setup right is close to the work we already do. It also introduces us to businesses that later need more advanced customer-service automation, which is where Reciva AI comes in. You're under no obligation either way.",
    },
    {
      q: "What is Reciva AI?",
      a: "Reciva AI is a WhatsApp AI receptionist for businesses, built by Lexnnovation Studios. It replies to enquiries, answers common questions about your business, collects lead information, and hands the conversation to your team when a person is needed.",
    },
    {
      q: "What types of businesses can use Reciva?",
      a: "Any business that gets customer enquiries on WhatsApp: retail and online stores, restaurants, real estate, car rental and travel, clinics and salons, training providers, and service businesses of most kinds.",
    },
  ],

  // Values below must match the CHECK constraints on public.landingpage_leads.
  form: {
    industries: [
      "Ecommerce / online store",
      "Restaurant / food",
      "Travel / tourism",
      "Car rental",
      "Real estate",
      "Training / education",
      "Health / clinic / salon",
      "Professional services",
      "Retail shop",
      "Other",
    ],
    usesWhatsapp: ["Yes", "No"],
    runsMetaAds: ["Yes", "No", "Sometimes"],
    requestedHelp: [
      "Meta Business Verification Support",
      "WhatsApp AI Receptionist",
      "Both",
      "Not sure",
    ],
  },
};

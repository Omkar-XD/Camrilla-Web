export const SITE_META = {
  name: "Camrilla",
  tagline: "Order Book For Photographers",
  title: "Camrilla — Manage Your Photography Business, All in One Place",
  description:
    "Stay on top of assignments, manage leads, track payments and organize your photography business effortlessly with Camrilla.",
};

export const ANDROID_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.camrilla.photographer";

export const GOOGLE_PLAY_URL = ANDROID_PLAY_STORE_URL;

/**
 * Configure the official Camrilla iOS App Store URL when available.
 * Keep empty until verified so iOS users are never sent to a wrong destination.
 */
export const IOS_APP_STORE_URL =
  "https://apps.apple.com/in/app/kwikmemories/id6717602527";

export const DOWNLOAD_QR_URL = "https://play.google.com/store/apps/details?id=com.camrilla.photographer";

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Blog", href: "#blog" },
  { label: "Our Story", href: "#our-story" },
];

export const HERO_COPY = {
  headlineLine1: "All-in-One",
  headlineLine2Highlight: "Photography Business",
  headlineLine2Suffix: "Management App",
  floatingCtaLabel: "Download for Android",
  floatingCtaSub: "Free on Google Play",
};

export const DOWNLOAD_PANEL_COPY = {
  eyebrow: "Available on Android",
  headline: "Get Camrilla on Your Phone",
  description:
    "Replace paper diaries and scattered spreadsheets. Carry your photography assignments, client leads, and payment schedules in your pocket.",
  ctaLabel: "Get it on Google Play",
  highlights: [
    "Calendar-first assignment & sub-event tracking",
    "Payment installments & due amount clarity",
    "Cloud-synced across your devices",
  ],
};

/**
 * Verified Camrilla metrics provided for TrustSection.
 */
export const TRUST_HIGHLIGHTS = [
  {
    value: "4,500+",
    label: "Photographers",
  },
  {
    value: "12,000+",
    label: "Assignments",
  },
  {
    value: "4.3★",
    label: "Rating",
  },
];

export const CAMRILLA_FEATURES = [
  {
    id: "payments",
    title: "Payments",
    description:
      "Manage all order payments and due amounts with Camrilla, best client management software for photographers. Save time from complex calculations.",
    icon: "wallet",
  },
  {
    id: "reminders",
    title: "Reminders",
    description:
      "Remind your clients for pending payments using auto generated reminder messages. Mind Blowing Right? Hurry up and own the best business software for photographers.",
    icon: "bell",
  },
  {
    id: "leads",
    title: "Leads Manager",
    description:
      "Now you can effectively manage all your leads in one place with the app. Take easy follow-ups and increase the chances to convert them. Truly Camrilla is the best Photography CRM App.",
    icon: "users",
  },
  {
    id: "assignment",
    title: "Assignment",
    description:
      "Manage your all assignments effectively and easily with Camilla. You can manage your monthly year schedules very easily with Camilla.",
    icon: "calendar",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    id: "add-assignment",
    number: "01",
    badgeLabel: "Add Assignment",
    title: "1. Add Your First Assignment",
    description:
      "Enter customer details, assignment details, and function details in a simple three-step process—organizing every shoot and sub-event in seconds.",
    points: [
      "Customer details",
      "Assignment details",
      "Function details",
      "Simple three-step process",
    ],
    screenAlt:
      "Camrilla Add Assignment screen showing customer, assignment, and assign-to tabs",
  },
  {
    id: "payment-details",
    number: "02",
    badgeLabel: "Payment Details",
    title: "2. Payment Details",
    description:
      "Add the total contract amount, record your first payment instalment, and send clear payment notifications so you never lose track of dues.",
    points: [
      "Total contract amount",
      "First payment instalment",
      "Payment notifications",
    ],
    screenAlt:
      "Camrilla Add Payment screen showing total cost, received payment, and save button",
  },
  {
    id: "enjoy-app",
    number: "03",
    badgeLabel: "Studio Dashboard",
    title: "3. Enjoy The App",
    description:
      "Manage your photography business efficiently from one dashboard—tracking schedules, payments, and upcoming shoots effortlessly on the go.",
    points: [
      "Unified studio dashboard",
      "Schedule & shoot tracking",
      "Efficient mobile management",
    ],
    screenAlt: "Camrilla business management dashboard for photographers",
  },
];

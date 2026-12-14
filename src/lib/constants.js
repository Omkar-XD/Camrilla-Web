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

export const DOWNLOAD_QR_URL = ANDROID_PLAY_STORE_URL;

export const NAV_LINKS = [
  { label: "Home", href: "/#hero" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Blog", href: "/blog" },
  { label: "Our Story", href: "/our-story" },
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

export const PEEK_INSIDE_COPY = {
  eyebrow: "PEEK INSIDE",
  headingPrefix: "Peek",
  headingHighlight: "Inside",
  description: "A Simple & Easy to Use Business Software For Photographers.",
  supporting: "Camrilla is MUST HAVE APP you need to have in your phone.",
};

export const PEEK_INSIDE_SCREENSHOTS = [
  {
    id: "screen-1",
    title: "Monthly Assignments Calendar",
    alt: "Camrilla My Assignments monthly calendar view with total assignments and payment summary",
  },
  {
    id: "screen-2",
    title: "Yearly Schedule Overview",
    alt: "Camrilla My Assignments yearly overview showing total cost, received payments, and due payments",
  },
  {
    id: "screen-3",
    title: "Assignment Day Details",
    alt: "Camrilla assignment detail screen displaying assigned shoots and event timings",
  },
  {
    id: "screen-4",
    title: "Leads Manager",
    alt: "Camrilla All Leads screen with status filters for converted, closed, and in-progress inquiries",
  },
  {
    id: "screen-5",
    title: "Due Payments Popup",
    alt: "Camrilla Due Payments dialog with quick SMS reminder and call actions",
  },
  {
    id: "screen-6",
    title: "Yearly Due Payments",
    alt: "Camrilla yearly Due Payments list showing pending balances across clients",
  },
  {
    id: "screen-7",
    title: "Equipment Checklist & Notes",
    alt: "Camrilla Notes screen showing a photography equipment checklist",
  },
];

export const WHY_CAMRILLA_BENEFITS = [
  {
    id: "user-friendly",
    title: "User Friendly",
    description:
      "View all your events cleanly on the home screen, giving you an instant glance at Total Assignments, Total Payments, and Due Payments.",
    icon: "smile",
  },
  {
    id: "expert-team",
    title: "Expert Team",
    description:
      "Purpose-built by a team focused on real photography studio workflows—replacing scattered diaries and spreadsheets.",
    icon: "award",
  },
  {
    id: "data-on-cloud",
    title: "Data on Cloud",
    description:
      "Your assignments, client records, and business details are stored safely on the cloud so you can access them anytime across devices.",
    icon: "cloud",
  },
  {
    id: "support",
    title: "Support",
    description:
      "Share feedback directly inside the app to get issues resolved quickly—our support team is just a click away.",
    icon: "headphones",
  },
];

export const AUTO_RECEIPTS_COPY = {
  eyebrow: "SMART PAYMENTS",
  headingPrefix: "Auto Generated",
  headingHighlight: "Receipts",
  description:
    "Send professional Smart Payment Received Receipts and Auto-Generated Due Payment Reminders to your clients in one tap—eliminating manual follow-ups and calculation errors.",
  highlights: [
    "Instant payment-received receipts sent straight to clients",
    "Auto-generated due payment reminders for pending balances",
    "Clear date-wise installment tracking per assignment",
  ],
};

export const BRAND_BANNER_COPY = {
  eyebrow: "BUILT FOR STUDIO OWNERS",
  headingPrefix: "Focus on the Shot.",
  headingHighlight: "We Handle the Rest.",
  description:
    "Carry your entire photography order book, client pipeline, and payment ledger in your pocket.",
};

export const TESTIMONIALS_DATA = [
  {
    name: "Swapnil Shevale",
    role: "Professional Wedding Photographer",
    initials: "SS",
  },
  {
    name: "Dhiraj Manmode",
    role: "Professional Photographer",
    initials: "DM",
  },
  {
    name: "Shriganesh Joglekar",
    role: "CEO",
    initials: "SJ",
  },
  {
    name: "Moti Idnani",
    role: "Professional Drone Photographer",
    initials: "MI",
  },
  {
    name: "Raj Patel",
    role: "Professional Photographer",
    initials: "RP",
  },
];

export const BLOG_URL = "https://camrilla.com/blog/";

export const BLOG_POSTS = [
  {
    id: "candid-photography",
    category: "Photography Tips",
    date: "Dec 7, 2019",
    author: "Team Camrilla",
    title: "What Is Candid Photography?",
    excerpt:
      "Candid photography means capturing true moments as they happen—focusing on raw, unscripted emotions without artificial posing.",
    href: "/blog/candid-photography",
    externalHref: "https://camrilla.com/blog/",
    content: [
      "Candid photography is all about capturing authentic, unposed moments as they naturally unfold. Instead of asking subjects to hold a rigid smile or look directly into the lens, a candid photographer observes emotions, expressions, and interactions in real time.",
      "For wedding, event, and portrait photographers, candid storytelling is often what clients treasure most. Anticipating the right moment, working quietly with natural light, and staying prepared for fast-changing scenes helps turn fleeting reactions into timeless photographs.",
      "While you focus on capturing those genuine moments behind the lens, Camrilla keeps your shoot schedules, client assignments, and payment reminders organized in the background so nothing interrupts your creative flow.",
    ],
  },
  {
    id: "google-my-business",
    category: "Studio Growth",
    date: "Camrilla Guide",
    author: "Team Camrilla",
    title: "Growing Your Photography Studio Online",
    excerpt:
      "Improve your photography business's online presence and attract more local bookings using tools like Google My Business.",
    href: "/blog/google-my-business",
    externalHref: "https://camrilla.com/blog/",
    content: [
      "Building a strong digital presence helps local clients discover your photography studio when they search for wedding, portrait, or commercial photographers nearby.",
      "Keeping your Google My Business profile updated with recent portfolio work, accurate studio hours, contact information, and client reviews builds immediate trust before a prospect ever reaches out.",
      "Once new inquiries start arriving, pairing your online visibility with Camrilla's Leads Manager ensures every lead receives timely follow-ups and converts smoothly into a booked assignment.",
    ],
  },
  {
    id: "order-book-workflow",
    category: "Productivity",
    date: "Camrilla Guide",
    author: "Team Camrilla",
    title: "Managing Assignments & Payments Without Paper",
    excerpt:
      "Replace physical order books with cloud-synced schedules, automated due reminders, and organized lead follow-ups.",
    href: "/blog/order-book-workflow",
    externalHref: "https://camrilla.com/blog/",
    content: [
      "Traditional paper diaries and scattered spreadsheets make it easy to miss double-bookings, lose client notes, or forget pending payment installments during busy photography seasons.",
      "Moving your order book to Camrilla gives you a clear top-level view of your upcoming monthly and yearly schedule, sub-event functions, total contract amounts, and due balances—all stored safely on the cloud.",
      "With automatic payment reminders and organized client records in your pocket, you can protect your studio's cashflow and deliver a more professional experience on every shoot.",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Is Camrilla free to use?",
    answer:
      "Camrilla offers a free basic tier on Android so photographers and videographers can organize core work orders, schedules, and leads, alongside a Professional Plan for long-term studio management.",
  },
  {
    question: "Why does Camrilla use a subscription model instead of lifetime pricing?",
    answer:
      "Ongoing sustainability is essential for applications handling personal and business data where photographers continuously store notes, client details, and payment records over time.",
  },
  {
    question: "Are discounts available for annual plans or photography associations?",
    answer:
      "Yes. Camrilla provides annual subscription discounts as well as bulk purchase options for photography organizations and associations.",
  },
  {
    question: "Is my studio data safe and accessible across devices?",
    answer:
      "Yes. Your assignments and business details are stored safely on the cloud, allowing you to access your records anytime across your devices.",
  },
  {
    question: "How can I contact Camrilla for support?",
    answer:
      "You can share feedback directly inside the Camrilla app, email us at camrilla.app@gmail.com, or call +91 9158287488.",
  },
];

export const NEWSLETTER_COPY = {
  eyebrow: "STAY UPDATED",
  headingPrefix: "Subscribe to",
  headingHighlight: "Camrilla Community",
  description:
    "Receive photography business tips, product updates, and studio workflow guides.",
  placeholder: "Enter your email address",
  buttonLabel: "Subscribe",
};

export const CONTACT_INFO = {
  email: "camrilla.app@gmail.com",
  phone: "+91 9158287488",
  address: "201, Ashwin, Rohit Nagar, Bavdhan, Pune 411021",
  website: "https://camrilla.com/",
};

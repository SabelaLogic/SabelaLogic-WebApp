export interface LandingProof {
  name: string;
  kind: string;
  summary: string;
  image: string;
  imageAlt: string;
  href?: string;
  hrefLabel?: string;
  accent: string;
}

export interface LandingPage {
  slug: string;
  path: string;
  title: string;
  description: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  intro: string;
  stats: { value: string; label: string }[];
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  proofHeading: string;
  proofIntro: string;
  proof: LandingProof[];
  deliverablesHeading: string;
  deliverables: { title: string; body: string }[];
  processHeading: string;
  process: string[];
  faqs: { q: string; a: string }[];
  whatsappText: string;
  closing: string;
}

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "web-development-bloemfontein",
    path: "/services/web-development-bloemfontein",
    title: "Web Development in Bloemfontein | SabelaLogic",
    description:
      "Business websites designed and built in Bloemfontein: 48-hour landing pages to full brand sites, fast on mobile, with WhatsApp booking and Google-ready setup.",
    crumb: "Web Development Bloemfontein",
    eyebrow: "WEB DEVELOPMENT · BLOEMFONTEIN",
    h1: "Websites that make a Bloemfontein business look as good as it really is.",
    intro:
      "SabelaLogic designs and builds business websites from Bloemfontein for salons, studios, repair shops, lenders and service businesses across South Africa. Every site is fast on a phone, easy to find on Google, and one tap away from a WhatsApp conversation with you.",
    stats: [
      { value: "48h", label: "Landing page turnaround" },
      { value: "7 days", label: "Full multi-page website" },
      { value: "From R6 500", label: "Landing pages, fixed price" },
    ],
    serviceName: "Web Development in Bloemfontein",
    serviceType: "Web Development",
    serviceDescription:
      "Design and build of business websites, from 48-hour landing pages to full multi-page brand sites, for businesses in Bloemfontein and across South Africa.",
    proofHeading: "Recent websites built for local businesses",
    proofIntro:
      "Four live sites built for Bloemfontein and South African businesses. Open any of them on your phone to see how they feel.",
    proof: [
      {
        name: "After 8 Hair Salon",
        kind: "Bloemfontein hair studio",
        summary:
          "An editorial salon showcase with a lookbook that switches from monochrome to colour, separate styling menus, and instant WhatsApp booking.",
        image: "/clients/after8-desktop.webp",
        imageAlt: "After 8 Hair Salon website shown on a laptop",
        href: "https://after8hairstudio.pages.dev",
        hrefLabel: "after8hairstudio.pages.dev",
        accent: "#E6C38D",
      },
      {
        name: "Ponza The Stylist",
        kind: "Personal stylist & beauty brand",
        summary:
          "A warm personal beauty site with a 12-service style and price menu, a curated gallery of client transformations, and direct WhatsApp booking.",
        image: "/clients/ponza-desktop.webp",
        imageAlt: "Ponza The Stylist website shown on a laptop",
        href: "https://ponzathestylist.pages.dev",
        hrefLabel: "ponzathestylist.pages.dev",
        accent: "#D95D6A",
      },
      {
        name: "SMTD PC Solution",
        kind: "Bloemfontein laptop repair studio",
        summary:
          "A bold, technical storefront for a laptop repair studio, built to turn searches for repairs into calls and WhatsApp messages.",
        image: "/clients/smtd-desktop.webp",
        imageAlt: "SMTD PC Solution website shown on a laptop",
        href: "https://smtd-pc.pages.dev",
        hrefLabel: "smtd-pc.pages.dev",
        accent: "#6AE033",
      },
      {
        name: "Ixololwethu Solutions",
        kind: "Digital lending platform",
        summary:
          "A calm, trustworthy lending site with a live loan calculator, clear repayment terms and a requirements checklist that leads borrowers to apply online or on WhatsApp.",
        image: "/clients/ixololwethu-desktop.webp",
        imageAlt: "Ixololwethu Solutions website shown on a laptop",
        href: "https://ixololwethu.pages.dev",
        hrefLabel: "ixololwethu.pages.dev",
        accent: "#9EE04E",
      },
    ],
    deliverablesHeading: "What your website includes",
    deliverables: [
      {
        title: "Design that fits your brand",
        body: "Colours, type, photography and motion chosen for your business, not a recycled template. Beautiful on a phone first, because that is where most of your customers will see it.",
      },
      {
        title: "Fast, mobile-first pages",
        body: "Lightweight images and clean code so pages open quickly on mobile data. Tested on real handsets before handover.",
      },
      {
        title: "WhatsApp booking and enquiries",
        body: "Clear buttons that open a WhatsApp chat with you, with the service or product already filled in, so a visitor becomes a conversation.",
      },
      {
        title: "Ready for Google and your Business Profile",
        body: "Page titles, descriptions, structured business details and a sitemap, with your name, area and contact details matching your Google Business Profile.",
      },
      {
        title: "Your domain, set up properly",
        body: "Domain connection, secure HTTPS and basic visitor analytics configured, so you can see who is visiting and where they come from.",
      },
      {
        title: "Yours on handover",
        body: "You own the finished website outright once the final payment is made, with notes on how to update it.",
      },
    ],
    processHeading: "How a website build works",
    process: [
      "Tell me about your business on WhatsApp or through the start-a-build form.",
      "You receive a fixed quote and delivery date within 24 hours.",
      "We agree the pages, words and look, then I design and build.",
      "You review the site on your own phone and I make the agreed changes.",
      "The site goes live on your domain, and you receive handover notes.",
    ],
    faqs: [
      {
        q: "How much does a website cost in Bloemfontein?",
        a: "Landing pages start from R6 500 and full multi-page websites start from R18 000. You get a fixed quote before any work begins, so the price does not change halfway through.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A landing page is delivered in 48 hours. A full multi-page website is typically delivered in 7 days, depending on how quickly content and photos are ready.",
      },
      {
        q: "Do you only work with businesses in Bloemfontein?",
        a: "No. SabelaLogic is based in Bloemfontein and works with businesses across the Free State and South Africa, as well as clients further afield. Everything can be handled over WhatsApp, email and calls.",
      },
      {
        q: "Can my website link to my Google Business Profile?",
        a: "Yes. Your site can link to your Google Business Profile, and the business name, area and contact details on the site are set up to match it, which helps customers recognise you.",
      },
      {
        q: "Will I be able to update the website myself?",
        a: "Where a site needs regular updates, it is built so you can change content yourself. Otherwise, small updates can be handled for you after launch.",
      },
    ],
    whatsappText: "Hi Lunga, I'd like a website for my business.",
    closing: "Ready for a website your customers will remember?",
  },
  {
    slug: "app-development-south-africa",
    path: "/services/app-development-south-africa",
    title: "App Development in South Africa | SabelaLogic",
    description:
      "Custom web apps, client portals, booking engines and payment-ready MVPs built in 10 days for South African businesses, with Paystack rand payments.",
    crumb: "App Development South Africa",
    eyebrow: "APP DEVELOPMENT · SOUTH AFRICA",
    h1: "Custom web apps and client portals, built in 10 days.",
    intro:
      "When a website is not enough, SabelaLogic builds the app behind the business: client portals, booking engines, lending calculators, voting platforms and dealer systems. Built in Bloemfontein for South African businesses, with accounts, a database, ZAR payments and an admin view you can run yourself.",
    stats: [
      { value: "10 days", label: "Web app MVP delivery" },
      { value: "From R80 000", label: "Web app MVP, fixed price" },
      { value: "ZAR", label: "Paystack payments in rand" },
    ],
    serviceName: "App Development in South Africa",
    serviceType: "App Development",
    serviceDescription:
      "Custom web application development for South African businesses: client portals, booking engines, calculators and payment-ready MVPs with dashboards.",
    proofHeading: "Apps and platforms already built",
    proofIntro:
      "Real systems that handle logins, payments, votes and live data for South African businesses and events.",
    proof: [
      {
        name: "Ixololwethu Digital Lending Suite",
        kind: "Lending platform",
        summary:
          "A digital lending experience with a live loan calculator, 1, 3 and 5-month repayment terms, and a requirements page that prepares borrowers before they apply.",
        image: "/clients/ixololwethu-desktop.webp",
        imageAlt: "Ixololwethu Solutions digital lending site shown on a laptop",
        href: "https://ixololwethu.pages.dev",
        hrefLabel: "ixololwethu.pages.dev",
        accent: "#9EE04E",
      },
      {
        name: "SabelaLogic Live Client Portal",
        kind: "Client portal & build tracker",
        summary:
          "A private portal where clients sign in with email or phone number to follow live build progress, deliverables and payment status, with a private admin console behind it.",
        image: "/clients/portal-desktop.webp",
        imageAlt: "SabelaLogic live client portal showing build progress, stages and deliverables",
        href: "https://sabelalogic.co.za/login",
        hrefLabel: "sabelalogic.co.za/login",
        accent: "#e04a3a",
      },
      {
        name: "Redeemed & Rising Awards",
        kind: "Voting & payments platform",
        summary:
          "Attendees scan a QR code, verify by SMS one-time PIN, vote across categories, pay per vote and receive an SMS receipt. A private dashboard shows live tallies and the revenue split.",
        image: "/brand/rr-flow-screens.webp",
        imageAlt: "Redeemed & Rising Awards scan, verify, vote, pay and confirm screens",
        accent: "#f2a93b",
      },
      {
        name: "AutoShow Dealer OS",
        kind: "Dealership storefront & inventory",
        summary:
          "Live vehicle inventory and a digital showroom for a working Bloemfontein dealership, so the sales floor can publish real stock and photos straight from a phone.",
        image: "/brand/autoshow-live-trim.webp",
        imageAlt: "AutoShow Dealer OS vehicle inventory screen",
        href: "https://autoshowbloemfontein.co.za",
        hrefLabel: "autoshowbloemfontein.co.za",
        accent: "#e04a3a",
      },
    ],
    deliverablesHeading: "What a custom app can include",
    deliverables: [
      {
        title: "Accounts and secure sign-in",
        body: "Email, phone number or one-time PIN sign-in, with different access for customers, staff and admins.",
      },
      {
        title: "Client portals and dashboards",
        body: "A private space where your clients can see progress, documents, bookings or orders, and where you can update everything from one admin view.",
      },
      {
        title: "Paystack payments in rand",
        body: "Card and instant EFT payments through Paystack, checked on the server so an order is only marked paid once the payment is confirmed.",
      },
      {
        title: "Booking engines and calculators",
        body: "Slot booking, quote calculators and loan or repayment estimators that give customers an answer immediately.",
      },
      {
        title: "SMS and WhatsApp notifications",
        body: "Confirmations, reminders and receipts sent automatically by SMS or WhatsApp as things happen in the app.",
      },
      {
        title: "A working MVP in 10 days",
        body: "A focused first version with the features that matter, live and usable, ready to grow once real customers are using it.",
      },
    ],
    processHeading: "How an app build works",
    process: [
      "We talk through what the app must do and who will use it.",
      "You receive a written scope, fixed quote and delivery date within 24 hours.",
      "The data, screens and payment flow are designed and agreed.",
      "The app is built and you can follow progress in your client portal.",
      "You test it, then it goes live with admin access and handover notes.",
    ],
    faqs: [
      {
        q: "How much does a custom web app cost in South Africa?",
        a: "A web app MVP starts from R80 000. The exact price depends on the features, and you receive a fixed quote before work starts.",
      },
      {
        q: "Can you really build an app in 10 days?",
        a: "A focused MVP with accounts, a database, payments and an admin view is delivered in 10 days. Larger platforms are scoped in stages so the first useful version still launches quickly.",
      },
      {
        q: "Do you build mobile apps for Android and iPhone?",
        a: "The focus is web apps that work beautifully in the browser on any phone, with no app store download needed. If your project needs an installable app, that can be discussed during scoping.",
      },
      {
        q: "Can the app take payments in rand?",
        a: "Yes. Payments are integrated through Paystack in South African rand, with server-side checks so payments are confirmed before an order or booking is marked as paid.",
      },
      {
        q: "Will I be able to manage the app myself?",
        a: "Yes. Every app includes an admin view so you can manage users, bookings, payments or content without needing a developer for everyday tasks.",
      },
    ],
    whatsappText: "Hi Lunga, I'd like to discuss a custom app or client portal.",
    closing: "Have an app idea that your business is ready for?",
  },
  {
    slug: "software-and-automation-south-africa",
    path: "/services/software-and-automation-south-africa",
    title: "Software & Business Automation South Africa | SabelaLogic",
    description:
      "Custom software and WhatsApp-first automation for South African businesses: recover missed calls, speed up follow-ups, cut no-shows and chase late invoices.",
    crumb: "Software & Automation",
    eyebrow: "SOFTWARE & AUTOMATION · SOUTH AFRICA",
    h1: "Foundation first. Then build.",
    intro:
      "Most businesses do not lose money because they lack customers. They lose it in the gaps: missed calls, slow replies, forgotten bookings and unpaid invoices. SabelaLogic builds custom software and WhatsApp-first automation from Bloemfontein that closes those gaps, in rand, with POPIA-conscious handling of customer details.",
    stats: [
      { value: "5", label: "Common revenue leaks fixed" },
      { value: "5", label: "Stages: capture to retain" },
      { value: "From R7 500", label: "Automation, scoped per job" },
    ],
    serviceName: "Software Development & Business Automation in South Africa",
    serviceType: "Software Development and Business Automation",
    serviceDescription:
      "Custom software and WhatsApp-first business automation for South African businesses, fixing missed calls, slow follow-ups, booking no-shows and late invoices.",
    proofHeading: "The five leaks, and how they get sealed",
    proofIntro:
      "Each leak is a place where enquiries, bookings or money quietly slip away. Automation closes them one at a time, starting with the one that costs you most.",
    proof: [],
    deliverablesHeading: "Automation built around how you already work",
    deliverables: [
      {
        title: "Missed-call to WhatsApp lead",
        body: "When you cannot answer, the caller receives a WhatsApp message inviting them to share what they need, so the enquiry is captured instead of lost.",
      },
      {
        title: "Faster lead follow-up",
        body: "New enquiries from your forms, email or WhatsApp are stored in one place and followed up automatically until someone replies.",
      },
      {
        title: "Booking reminders that cut no-shows",
        body: "Customers receive confirmations and reminders before their appointment, with an easy way to confirm or reschedule on WhatsApp.",
      },
      {
        title: "Payment links and invoice chasing",
        body: "Send a Paystack payment link in rand, and let polite automatic reminders follow up on unpaid invoices.",
      },
      {
        title: "BulkSMS messaging",
        body: "Send SMS confirmations, reminders and updates to customers who prefer text messages, through BulkSMS.",
      },
      {
        title: "Customer memory and retention",
        body: "Keep a record of each customer and their history, so follow-ups, thank-yous and return offers go out at the right time.",
      },
    ],
    processHeading: "Capture, convert, deliver, collect, retain",
    process: [
      "Capture: every call, message and form enquiry is recorded, even after hours.",
      "Convert: fast, personal follow-up turns enquiries into bookings and sales.",
      "Deliver: reminders and updates keep appointments and orders on track.",
      "Collect: payment links and reminders help you get paid on time.",
      "Retain: customer history powers follow-ups that bring people back.",
    ],
    faqs: [
      {
        q: "What is WhatsApp-first business automation?",
        a: "It is software that uses WhatsApp, the app your customers already use every day, to reply to enquiries, confirm bookings, send reminders and share payment links automatically.",
      },
      {
        q: "Which problem should I automate first?",
        a: "Start with the leak that costs you the most. For many businesses that is missed calls or slow follow-up. We look at where enquiries and money slip away, then fix that one first before adding more.",
      },
      {
        q: "How much does business automation cost?",
        a: "Automation starts from R7 500 and is scoped per job. You receive a fixed quote before any work begins.",
      },
      {
        q: "Is customer data handled in line with POPIA?",
        a: "Systems are designed to collect only the customer details needed, store them securely, and use them only for the purpose the customer contacted you about, in line with POPIA.",
      },
      {
        q: "Do I need to change the tools I already use?",
        a: "Usually not. Automation is built to work alongside your existing WhatsApp number, website, forms and payment provider wherever possible.",
      },
    ],
    whatsappText: "Hi Lunga, I'd like to automate follow-ups and bookings in my business.",
    closing: "Which leak is costing your business the most?",
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((p) => p.slug === slug);
}

export const LEAKS = [
  { name: "Lead Leak", body: "Enquiries arrive and wait too long for a reply, so the customer moves on." },
  { name: "Phone Leak", body: "Calls go unanswered while you are busy, and the caller tries someone else." },
  { name: "Booking Leak", body: "Appointments are forgotten or never confirmed, and the slot goes empty." },
  { name: "Money Leak", body: "Invoices and deposits stay unpaid because nobody follows up." },
  { name: "Memory Leak", body: "Past customers are forgotten, so repeat business quietly disappears." },
];

import { Business } from "../types/business";

export const demoBusinesses: Business[] = [
  {
    slug: "atlantic-coast",
    name: "Atlantic Coast",
    shortName: "Marine Surveying",
    logo: "/images/logo2.png",
    city: "Fort Lauderdale",
    state: "FL",
    coordinates: { lat: 26.07, lng: -80.07, label: "26.07° N / 80.07° W" },

    contact: {
      phone: "(954) 555-0184",
      email: "survey@atlanticcoastmarine.com",
      address: "Fort Lauderdale, FL",
      hours: "Mon–Sat, 7:00 AM – 6:00 PM",
    },

    hero: {
      bigWord: "MARINE",
      headlineLines: ["Independent Marine", "Surveys for"],
      headlineHighlight: ["Confident", "Decisions."],
      description:
        "Independent, thorough vessel inspections and lender-accepted PDF reports delivered within 48 hours. Protecting boat buyers, marine lenders, and underwriters with objective technical reporting.",
      primaryCtaLabel: "Request a Survey",
      secondaryCtaLabel: "Sample Report (PDF)",
      sampleReportUrl: "/sample-report.pdf",
      backgroundImage: "/images/bg-hero1.png",
      backgroundAlt: "Dramatic ocean sunset",
      yachtImage: "/images/yatch.png",
      yachtAlt: "Luxury yacht",
    },

    credentials: [
      {
        abbr: "SAMS®",
        label: "Accredited Marine Surveyor",
        description: "SAMS® AMS #1482 • Yachts & Small Craft",
      },
      {
        abbr: "ABYC",
        label: "ABYC Standards Certified",
        description: "NFPA 302 & USCG Compliance",
      },
      {
        abbr: "USCG",
        label: "100-Ton Master Captain",
        description: "22+ Years Marine Engineering",
      },
    ],


    about : {
      eyebrow: "About us",
  titleTop: "A Surveyor on Your Side",
  description:
    "Independent, objective, and professional inspection services for recreational and commercial vessels.",
  ctaLabel: "Learn More",
  ctaHref: "/about",
  images: {
    main: "/images/about-surveyor.jpg",
    top: "/images/about-cleat.jpg",
    bottom: "/images/about-helm.jpg",
  },
    },


    process: {
  eyebrow: "Our process",
  titleTop: "A Simple,",
  titleAccent: "Clear Process",
  description:
    "From request to results, we make the inspection experience easy and transparent.",
  steps: [
    { icon: "calendar", title: "Request a Survey" },
    { icon: "vessel", title: "Vessel Inspection" },
    { icon: "report", title: "Detailed Report" },
    { icon: "handshake", title: "Confident Decision" },
  ],
},

 
coverage: {
  eyebrow: "Coverage",
  title: "Serving All Major Marinas & Ports",
  description:
    "Mobile dockside surveying and inspections across all local harbors, yacht clubs, shipyards, and private slips. Reports accepted by all major lenders and underwriters.",
  image: "/images/coverage-img.webp",
  imageAlt:
    "Aerial view of a marina with yachts docked along the waterway",
  radiusLabel: "50-Mile Service Radius",
  dispatchTitle: "Mobile Dockside Dispatch",
  rating: "4.9 Google Rated",
  tag: "All Local Waterways & Marinas",
  radarText: "Coverage Radius • On-Site Marine Surveying",
  listTitle: "Key Harbors & Marinas Covered",
  marinas: [
    "Bahia Mar Yachting Center",
    "Lauderdale Marine Center & Shipyard",
    "Pier Sixty-Six Marina & Resort",
    "Harbour Towne Marina",
    "Miami Beach Marina & Yacht Club",
    "Palm Beach & Boca Raton Harbors",
  ],
  note:
    "Serving private slips, commercial yards, and haul-out facilities. Don't see your marina? Contact us to schedule.",
},


  },
];
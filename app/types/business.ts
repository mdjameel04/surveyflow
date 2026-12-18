export interface Credential {
  abbr: string; // short mark inside the circle: "SAMS®", "ABYC", "USCG"
  label: string; // "Accredited Marine Surveyor"
  description: string; // shown on lg screens
}



export interface CoverageData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  radiusLabel: string;
  dispatchTitle: string;
  rating: string;
  tag: string;
  radarText: string;
  listTitle: string;
  marinas: string[];
  note: string;
}



export type ProcessIcon = "calendar" | "vessel" | "report" | "handshake";

export interface ProcessStep {
  icon: ProcessIcon;
  title: string;
}

export interface ProcessContent {
  eyebrow: string;
  titleTop: string;
  titleAccent: string; // navy colour mein dikhta hai
  description: string;
  steps: ProcessStep[];
}


export interface AboutContent {
  eyebrow: string;
  titleTop: string; // "Trusted Marine Surveyors in"
  // titleAccent: string; // "South Florida" (navy colour mein dikhta hai)
  description: string;
  ctaLabel: string;
  ctaHref: string; // slug-aware banana ho to "/[slug]/about" jaisa rakh
  images: {
    main: string;
    top: string;
    bottom: string;
  };
}


export interface HeroContent {
  bigWord?: string; // giant background word, keep it <= 7 letters
  headlineLines: string[]; // plain lines, e.g. ["Independent Marine", "Surveys for"]
  headlineHighlight: string[]; // italic orange lines, e.g. ["Confident", "Decisions."]
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  sampleReportUrl?: string; // hide secondary button if missing
  backgroundImage: string;
  backgroundAlt: string;
  yachtImage: string;
  yachtAlt: string;
}

export interface Business {
  slug: string;
  name: string;
  shortName: string;
  logo: string;
  city: string;
  state: string;
  coordinates: { lat: number; lng: number; label: string };

  contact: {
    phone: string;
    email: string;
    address?: string;
    hours: string;
  };

  hero: HeroContent;
  credentials: Credential[];
    about: AboutContent;
    process: ProcessContent;
    coverage: CoverageData;
}



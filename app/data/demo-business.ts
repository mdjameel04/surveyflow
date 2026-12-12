import { Business } from "../types/business";

export const demoBusinesses: Business[] = [
  {
    slug: "atlantic-coast",
    name: "Atlantic Coast" ,
    shortName: "Marine Surveying",
    logo: "/images/logo2.png",
    city: "Fort Lauderdale",
    state: "FL",
    coordinates: { lat: 26.07, lng: -80.07, label: "26.07° N / 80.07° W" },

    contact: {
      phone: "(54) 555-0184",
      email: "survey@atlanticcoastmarine.com",
      address: "Fort Lauderdale, FL",
      hours: "Mon–Sat, 7:00 AM – 6:00 PM",
    }
}
]

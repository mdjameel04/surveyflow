// import { notFound } from "next/navigation";
// import type { Metadata } from "next";

// import Navbar from "../components/website/Navbar";
// import HeroSection from "../components/website/HeroSection";
// import AboutSection from "../components/website/AboutSection";
// import ProcessSection from "../components/website/ProcessSection";
// import InspectionScope from "../components/website/InspectionScope";
// import Coverage from "../components/website/Coverage";
// import Testimonials from "../components/website/Testimonials";
// import ContactForm from "../components/website/ContactForm";
// import Footer from "../components/website/Footer";

// import { demoBusinesses } from "../data/demo-business";

// type PageProps = {
//   params: Promise<{ slug: string }>;
// };

// function getBusiness(slug: string) {
//   return demoBusinesses.find((item) => item.slug === slug);
// }

// // Pre-build every demo business page
// export function generateStaticParams() {
//   return demoBusinesses.map((b) => ({ slug: b.slug }));
// }

// export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
//   const { slug } = await params;
//   const business = getBusiness(slug);
//   if (!business) return {};

//   const fullName = `${business.name} ${business.shortName}`;

//   return {
//     title: `Marine Surveyor in ${business.city}, ${business.state} | ${fullName}`,
//     description: `Independent marine surveys in ${business.city}, ${business.state}. Pre-purchase, insurance and damage inspections with detailed, lender-accepted reports.`,
//   };
// }

// export default async function Page({ params }: PageProps) {
//   const { slug } = await params;
//   const business = getBusiness(slug);

//   if (!business) notFound();

//   return (
//     <>
//       <Navbar business={business} />
//       <main>
//         <HeroSection business={business} />
//         <AboutSection business={business} />
//         <ProcessSection business={business} />
//         <InspectionScope business={business} />
//         <Coverage business={business} />
//         <Testimonials business={business} />
//         <ContactForm business={business} />
//       </main>
//       <Footer business={business} />
//     </>
//   );
// }
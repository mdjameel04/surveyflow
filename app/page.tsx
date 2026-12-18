import React from 'react'
import Navbar from './components/website/Navbar'
import { demoBusinesses } from './data/demo-business'
import HeroSection from './components/website/HeroSection';
import AboutSection from './components/website/AboutSection';
import ProcessSection from './components/website/ProcessSection';
import InspectionScope from './components/website/InspectionScope';
import Coverage from './components/website/Coverage';
import Testimonials from './components/website/Testimonials';
import Footer from './components/website/Footer';
import ServicesSection from './components/website/ServiceSection';
import { ContactForm } from './components/website/ContactForm';

function page() {
  const business = demoBusinesses.find(
    (item)=> item.slug=== "atlantic-coast"
  )
   if (!business) {
    throw new Error("Reel Escape business not found");
   }
   
  return (
    <div>
      <Navbar business={business} />
      <HeroSection  business={business} />
      <AboutSection business={business} />
      <ServicesSection/>
      <ProcessSection />
      <InspectionScope/>
      <Coverage business={business} />
      <Testimonials/>
      <ContactForm/>
      <Footer/>
      
     
    </div>
  )
}

export default page
 
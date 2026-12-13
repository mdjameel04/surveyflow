import React from 'react'
import Navbar from './components/website/Navbar'
import { demoBusinesses } from './data/demo-business'
import HeroSection from './components/website/HeroSection';
import AboutSection from './components/website/AboutSection';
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
      
    </div>
  )
}

export default page
 
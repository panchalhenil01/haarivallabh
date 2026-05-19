import React from 'react'
import Hero from '../Component/Hero'
import StatsSection from '../Component/stats/stats';
import FeaturedProducts from '../Component/featured/featured';
import WhyHRIPumps from '../Component/whychoose/whychoose';
import CTAAndFooter from '../Component/footer/footer';
import Navbar from '../Component/Navbar/navbar';



const Home = () => {
  return (
    <>
       <Navbar/>
        <Hero/>
        <StatsSection/>
        <FeaturedProducts/>
        <WhyHRIPumps/>
        <CTAAndFooter/>
    </>
  )
}

export default Home


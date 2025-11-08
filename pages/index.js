import React,{useState,useEffect} from 'react'

import {useStateContext} from "../Context/index"
import {Header,
  Footer,
  HeroSection,
  About,
  AboutRight,
  Feature,
  Price,
  Info,
  Faq,
  Testimonial,
  AboutThird,
  Service
} from "../Components/Home/index"

const index = () => {
  const {listMembership} = useStateContext();
  return (
    <div>
      {/* <button onClick={() => listMembership()}>LIST MEMBERSHIPS</button> */}
      <Header />
      <HeroSection />
      <Service />
      <About />
      <AboutRight />
      <AboutThird />
      <Feature />
      <Price />
      <Faq />
      <Info />
      <Footer />
    </div>
  )
}

export default index;
import React from 'react'
import Hero from '../../Components/Hero/Hero'
import AboutSection from '../../Components/AboutSection/AboutSection'
import Menu from '../Menu/Menu'
import ChefsComponent from '../../Components/Chefs/ChefsComponent'
import NewsLetter from '../../Components/NewsLetter/NewsLetter'
import Booking from '../../Components/Booking/Booking'

function Home() {
  return (
    <>
        <Hero/>
        <AboutSection/>
        <Menu/>
        <ChefsComponent/>
        <NewsLetter/>
        <Booking/>
    </>
  )
}

export default Home
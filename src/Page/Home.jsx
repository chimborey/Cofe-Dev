import React from 'react'
import Hero from '../Components/Hero'
import Menu from './Menu'
import AboutUs from '../Components/AboutUs'
import ProductUs from '../Components/ProductUs'
import ReviewsUs from '../Components/ReviewsUs'

const Home = () => {
      return (
            <main>
                  <Hero />
                  <Menu />
                  <AboutUs />
                  <ProductUs />
                  <ReviewsUs />
            </main>
      )
}

export default Home
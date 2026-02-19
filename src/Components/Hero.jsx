import React from 'react'
import { Link } from 'react-router-dom'
import H1 from '../assets/h1.png'
const Hero = () => {
      return (
            <section className='w-full overflow-hidden bg-gradient-to-r from-blue-200 to-red-700 py-14'>
                  <main className='mt-12 container'>
                        {/* hero */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                              {/* hero-left-text */}
                              <div>
                                    <h3 className='font-hero' data-aos='fade-up' data-aos-delay='300'>start your day with <br /> a steaming cup of <button> coffee</button></h3>
                                    <p className='font-desc' data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptate eveniet ipsam obcaecati quis dolorum nihil in dolore architecto incidunt, perspiciatis nisi est et adipisci ex eligendi deleniti facilis, modi amet, error labore fuga sed ipsum? Nam, consectetur!</p>
                                    <div className='flex space-x-7 mt-3 items-center text-center' data-aos='fade-up' data-aos-delay='900'>
                                          <Link to={'product'} className='btn'>add to cart</Link >
                                          <Link to={'/menu'} className='btn'>more menu</Link>
                                    </div>
                              </div>
                              {/* hero-left-text */}
                              <div className='overflow-hidden cursor-not-allowed relative w-full' data-aos='fade-up' data-aos-delay='450'>
                                    <img src={H1} alt="" className='w-full h-44 md:w-[470px] md:h-[470px] sm:w-[470px] sm:h-[490px]  -rotate-6 hover:-rotate-0 duration-300 transition-all cursor-not-allowed'/>
                                    <div>
                                          <h3 className='span-group absolute top-5 right-7 md:top-12 md:right-7 lg:top-9 lg:right-16 bg-white py-2 px-7 sm:right-20 text-center rounded-full -rotate-12 hover:-rotate-0 duration-300 transition-all'>14K</h3>
                                    </div>
                                    <div>
                                          <h3 className='span-group absolute bottom-5 left-0 md:bottom-16 md:left-4  lg:bottom-12 lg:left-0 sm:bottom-16 sm:left-9 bg-white py-2 px-7 text-center rounded-full -rotate-6 hover:-rotate-0 duration-300 transition-all'>coppuccino</h3>
                                    </div>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default Hero
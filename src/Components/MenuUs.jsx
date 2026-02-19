import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
import M1 from '../assets/m1.webp'
import M2 from '../assets/m2.jpg'
import M3 from '../assets/m3.jpg'
import M4 from '../assets/m4.jpg'
import M5 from '../assets/m5.webp'
import M6 from '../assets/m6.webp'
const MenuUs = () => {
      return (
            <section className='w-full py-14 overflow-hidden bg-gradient-to-r from-purple-200 to-red-700'>
                  <main className='mt-12 container'>
                        {/* menu */}
                        <div className='text-center' data-aos='zoom-in' data-aos-delay='300'>
                              <h3 className='font-title'>our menu</h3>
                        </div>
                        {/* menu-grid */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                              {/* grid01 */}
                              <div data-aos='fade-up' data-aos-delay='300'>
                                    <div className='shadow overflow-hidden flex flex-col items-start space-y-3 bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer' >
                                          <img src={M1} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>espresso</h3>
                                          <div className='flex justify-between items-center space-x-28'>
                                                <div className='flex items-start gap-3 mb-9 ml-2'>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>hot</button>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>cold</button>
                                                </div>
                                                <FaShoppingCart className='text-black w-10 h-10 mb-9 rounded-full bg-orange-200 py-1 px-2'/>
                                          </div>
                                    </div>
                              </div>
                              {/* grid02 */}
                              <div data-aos='fade-up' data-aos-delay='600'>
                                    <div className='shadow overflow-hidden flex flex-col items-start space-y-3 bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer'>
                                          <img src={M2} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>cappuccino</h3>
                                          <div className='flex justify-between items-center space-x-28'>
                                                <div className='flex items-start gap-3 mb-9 ml-2'>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>hot</button>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>cold</button>
                                                </div>
                                                <FaShoppingCart className='text-black w-10 h-10 mb-9 rounded-full bg-orange-200 py-1 px-2'/>
                                          </div>
                                    </div>
                              </div>
                              {/* grid03 */}
                              <div data-aos='fade-up' data-aos-delay='900'>
                                    <div className='flex flex-col items-start space-y-3 shadow overflow-hidden bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer'>
                                          <img src={M3} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>latte</h3>
                                          <div className='flex justify-between items-center space-x-28'>
                                                <div className='flex items-start gap-3 mb-9 ml-2'>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>hot</button>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>cold</button>
                                                </div>
                                                <FaShoppingCart className='text-black w-10 h-10 mb-9 rounded-full bg-orange-200 py-1 px-2'/>
                                          </div>
                                    </div>
                              </div>{/* grid04 */}
                              <div data-aos='fade-up' data-aos-delay='1200'>
                                    <div className='flex flex-col items-start space-y-3 shadow overflow-hidden bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer'>
                                          <img src={M4} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>americano</h3>
                                          <div className='flex justify-between items-center space-x-28'>
                                                <div className='flex items-start gap-3 mb-9 ml-2'>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>hot</button>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>cold</button>
                                                </div>
                                                <FaShoppingCart className='text-black w-10 h-10 mb-9 rounded-full bg-orange-200 py-1 px-2'/>
                                          </div>
                                    </div>
                              </div>{/* grid05 */}
                              <div data-aos='fade-up' data-aos-delay='1500'>
                                    <div className='flex flex-col items-start space-y-3 shadow overflow-hidden bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer'>
                                          <img src={M5} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>mocchiata</h3>
                                          <div className='flex justify-between items-center space-x-28'>
                                                <div className='flex items-start gap-3 mb-9 ml-2'>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>hot</button>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>cold</button>
                                                </div>
                                                <FaShoppingCart className='text-black w-10 h-10 mb-9 rounded-full bg-orange-200 py-1 px-2'/>
                                          </div>
                                    </div>
                              </div>{/* grid06 */}
                              <div data-aos='fade-up' data-aos-delay='1800'>
                                    <div className='flex flex-col items-start space-y-3 shadow overflow-hidden bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer'>
                                          <img src={M6} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>doppio</h3>
                                          <div className='flex justify-between items-center space-x-28'>
                                                <div className='flex items-start gap-3 mb-9 ml-2'>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>hot</button>
                                                      <button className='px-5 py-2 rounded-lg bg-orange-300 text-black'>cold</button>
                                                </div>
                                                <FaShoppingCart className='text-black w-10 h-10 mb-9 rounded-full bg-orange-200 py-1 px-2'/>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default MenuUs
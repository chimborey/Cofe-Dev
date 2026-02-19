import React from 'react'
import P1 from '../assets/p1.jpg'
import P2 from '../assets/p2.webp'
import P3 from '../assets/p3.webp'
import { IoStar } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import { IoStarHalf } from "react-icons/io5";
const ProductUs = () => {
      return (
            <section className='w-full py-14 overflow-hidden bg-gradient-to-r from-green-200 to-red-700'>
                  <main className='mt-12 container'>
                        {/* Product-center */}
                        <div className='text-center' data-aos='zoom-in' data-aos-delay='300'>
                              <h3 className='font-title'>our Product</h3>
                        </div>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                              {/* grid01 */}
                              <div data-aos='fade-up' data-aos-delay='300'>
                                    <div className='shadow overflow-hidden flex flex-col items-center space-y-3 bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer' >
                                          <img src={P1} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>nespresso</h3>
                                          <div className='flex flex-col items-center space-y-3'>
                                                <div className='flex items-start gap-2 ml-2'>
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStarHalf className='text-yellow-400' size={17} />
                                                </div>
                                                <h3 className='span-group'>$ 15.99</h3>
                                                <div>
                                                      <button className='btn mb-9'>add to cart</button>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                              {/* grid02 */}
                              <div data-aos='fade-up' data-aos-delay='600'>
                                    <div className='shadow overflow-hidden flex flex-col items-center space-y-3 bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer'>
                                          <img src={P2} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>aeropress</h3>
                                          <div className='flex flex-col items-center space-y-3'>
                                                <div className='flex items-start gap-2 ml-2'>
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStarHalf className='text-yellow-400' size={17} />
                                                </div>
                                                <h3 className='span-group'>$ 15.99</h3>
                                                <div>
                                                      <button className='btn mb-9'>add to cart</button>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                              {/* grid03 */}
                              <div data-aos='fade-up' data-aos-delay='900'>
                                    <div className='flex flex-col items-center space-y-3 shadow overflow-hidden bg-white w-full rounded-lg hover:-translate-y-3 duration-300 transition-all mt-7 cursor-pointer'>
                                          <img src={P3} alt="" className='w-full h-48 rounded-lg hover:scale-110 duration-300 transition-all' />
                                          <h3 className='font-group px-4'>chemex</h3>
                                          <div className='flex flex-col items-center space-y-3'>
                                                <div className='flex items-start gap-2 ml-2'>
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStar className='text-yellow-400' size={17} />
                                                      <IoStarHalf className='text-yellow-400' size={17} />
                                                </div>
                                                <h3 className='span-group'>$ 15.99</h3>
                                                <div>
                                                      <button className='btn mb-9'>add to cart</button>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default ProductUs
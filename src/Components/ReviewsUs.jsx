import React from 'react'
import { IoStarHalf } from "react-icons/io5";
import { IoStar } from "react-icons/io5";
import { FaQuoteRight } from "react-icons/fa";
import R1 from '../assets/r1.webp'
import R2 from '../assets/r2.jpg'
import R3 from '../assets/r3.avif'
const ReviewsUs = () => {
      return (
            <section className='w-full py-14 overflow-hidden bg-gradient-to-r from-green-200 to-red-700'>
                  <main className='mt-12 container'>
                        {/* reviews-center */}
                        <div className='text-center' data-aos='zoom-in' data-aos-delay='300'>
                              <h3 className='font-title'>customer's reviews</h3>
                        </div>
                        {/* reviews-grid */}
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                              {/* grid01 */}
                              <div data-aos='zoom-in' data-aos-delay='300'>
                                    <div className='overflow-hidden relative w-full shadow bg-white rounded-lg cursor-not-allowed mt-7 flex flex-col items-start hover:scale-95 duration-300 transition-all'>
                                          <div className='flex items-start gap-2 px-3 py-4'>
                                                <img src={R1} alt="" className='w-16 h-16 rounded-full border-4 border-red-700 shadow' />
                                                <div className='flex items-start flex-col'>
                                                      <h3 className='font-group'>olivia ava</h3>
                                                      <div className='flex items-start gap-2 ml-2'>
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStarHalf className='text-yellow-400' size={17} />
                                                      </div>
                                                </div>
                                          </div>
                                          <div className='px-3 mb-9'>
                                                <p className='font-desc'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, enim harum quae similique ipsa, minima sunt reprehenderit, corporis aperiam nostrum excepturi maiores accusamus cum sequi delectus illum fuga nam! Sint ullam doloribus itaque ratione aliquam qui odit adipisci vel temporibus porro. Asperiores itaque molestias odio earum. Explicabo nam delectus libero asperiores sequi aperiam veritatis ex magni nostrum corrupti voluptates deserunt, eligendi facere sed sint inventore est. Optio nihil corporis culpa voluptatibus sunt illum ipsum cupiditate in nulla?</p>
                                          </div>
                                          <div>
                                                <FaQuoteRight className='text-yellow-400 absolute top-7 right-3' size={33} />
                                          </div>
                                    </div>
                              </div>
                              {/* grid02 */}
                              <div data-aos='zoom-in' data-aos-delay='600'>
                                    <div className='overflow-hidden relative w-full shadow bg-white rounded-lg cursor-not-allowed flex flex-col items-start hover:scale-95 duration-300 transition-all mt-7'>
                                          <div className='flex items-start gap-2 px-3 py-4'>
                                                <img src={R2} alt="" className='w-16 h-16 rounded-full border-4 border-red-700 shadow' />
                                                <div className='flex items-start flex-col'>
                                                      <h3 className='font-group'>john deo</h3>
                                                      <div className='flex items-start gap-2 ml-2'>
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStarHalf className='text-yellow-400' size={17} />
                                                      </div>
                                                </div>
                                          </div>
                                          <div className='px-3 mb-9'>
                                                <p className='font-desc'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, enim harum quae similique ipsa, minima sunt reprehenderit, corporis aperiam nostrum excepturi maiores accusamus cum sequi delectus illum fuga nam! Sint ullam doloribus itaque ratione aliquam qui odit adipisci vel temporibus porro. Asperiores itaque molestias odio earum. Explicabo nam delectus libero asperiores sequi aperiam veritatis ex magni nostrum corrupti voluptates deserunt, eligendi facere sed sint inventore est. Optio nihil corporis culpa voluptatibus sunt illum ipsum cupiditate in nulla?</p>
                                          </div>
                                          <div>
                                                <FaQuoteRight className='text-yellow-400 absolute top-7 right-3' size={33} />
                                          </div>
                                    </div>
                              </div>
                              {/* grid03 */}
                              <div data-aos='zoom-in' data-aos-delay='900'>
                                    <div className='overflow-hidden relative w-full shadow bg-white rounded-lg cursor-not-allowed flex flex-col items-start hover:scale-95 duration-300 transition-all mt-7'>
                                          <div className='flex items-start gap-2 px-3 py-4'>
                                                <img src={R3} alt="" className='w-16 h-16 rounded-full border-4 border-red-700 shadow' />
                                                <div className='flex items-start flex-col'>
                                                      <h3 className='font-group'>sofia zoe</h3>
                                                      <div className='flex items-start gap-2 ml-2'>
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStar className='text-yellow-400' size={17} />
                                                            <IoStarHalf className='text-yellow-400' size={17} />
                                                      </div>
                                                </div>
                                          </div>
                                          <div className='px-3 mb-9'>
                                                <p className='font-desc'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus, enim harum quae similique ipsa, minima sunt reprehenderit, corporis aperiam nostrum excepturi maiores accusamus cum sequi delectus illum fuga nam! Sint ullam doloribus itaque ratione aliquam qui odit adipisci vel temporibus porro. Asperiores itaque molestias odio earum. Explicabo nam delectus libero asperiores sequi aperiam veritatis ex magni nostrum corrupti voluptates deserunt, eligendi facere sed sint inventore est. Optio nihil corporis culpa voluptatibus sunt illum ipsum cupiditate in nulla?</p>
                                          </div>
                                          <div>
                                                <FaQuoteRight className='text-yellow-400 absolute top-7 right-3' size={33} />
                                          </div>
                                    </div>
                              </div>

                        </div>
                  </main>
            </section>
      )
}

export default ReviewsUs
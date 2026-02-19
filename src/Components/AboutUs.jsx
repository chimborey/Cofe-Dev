import React from 'react'
import A1 from '../assets/a1.webp'
const AboutUs = () => {
  return (
    <section className='w-full py-14 overflow-hidden bg-gradient-to-r from-orange-200 to-red-700'>
      <main className='mt-12 container'>
            {/* about-center */}
            <div className='text-center' data-aos='zoom-in' data-aos-delay='300'>
                  <h3 className='font-title'>about us</h3>
            </div>
            {/* about-grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-7'>
                  {/* about-left-img */}
                  <div data-aos='fade-right' data-aos-delay='300'>
                        <img src={A1} alt="" className='w-full h-44 md:w-[430px] md:h-[430px] rounded-lg cursor-not-allowed shadow -rotate-6 hover:-rotate-0 hover:scale-95 transition-all duration-300'/>
                  </div>
                  {/* about-right-text */}
                  <div className='flex flex-col items-start space-x-5'>
                        <h3 className='font-group'  data-aos='fade-left' data-aos-delay='300'>what makes our coffee <br /> spcial?</h3>
                        <p className="font-desc"  data-aos='fade-left' data-aos-delay='600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam molestias sapiente obcaecati quasi aspernatur, sint reiciendis quod atque ipsam voluptatibus voluptatum ut inventore soluta, architecto minima excepturi vero reprehenderit rem modi consequuntur quo! Corporis, dolores quae laboriosam nisi odio, culpa distinctio velit molestias, ratione voluptates dolorem in!</p>
                        <p className="font-desc"  data-aos='fade-left' data-aos-delay='900'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam molestias sapiente obcaecati quasi aspernatur, sint reiciendis quod atque ipsam voluptatibus voluptatum ut inventore soluta, architecto minima excepturi vero reprehenderit rem modi consequuntur quo! Corporis, dolores quae laboriosam nisi odio, culpa distinctio velit molestias, ratione voluptates dolorem in!</p>
                        <div  data-aos='fade-left' data-aos-delay='1200'>
                              <button className='btn'>learn more</button>
                        </div>
                  </div>
            </div>
      </main>
    </section>
  )
}

export default AboutUs
import React from 'react'
import { Link } from 'react-router-dom'
import { CiMenuFries } from "react-icons/ci";
import { MdOutlineCloseFullscreen } from "react-icons/md";
import { PiCoffeeFill } from "react-icons/pi";
const Navbar = () => {
      // scrolled
      const [isScrolled, setIsScrolled] = React.useState(false)
      React.useEffect(() => {
            const handleScroll = () => {
                  setIsScrolled(window.screenY > 50)
            }
            window.addEventListener('scroll', handleScroll)
            return () => {
                  window.removeEventListener('scroll', handleScroll)
            }
      }, [])
      // click menu
      const [isOpenNav, setIsOpenNav] = React.useState (false)
      return (
            <section className={` w-full top-0 left-0 z-50 fixed shadow-2xl backdrop-blur-3xl border-gray-400 ${isScrolled ? '' : 'bg-gradient-to-r from-yellow-100 to-yellow-700'}`}>
                  <main className='h-14 container flex justify-between items-center' data-aos='fade-down' data-aos-delay='300'>
                        {/* logo */}
                        <div className='flex items-center gap-2'>
                              <PiCoffeeFill size={25} className='text-black' />
                              <Link to={'/'} className='font-title'>cofe</Link>
                        </div>
                        {/* menu */}
                        <div className='py-14 hidden md:block'>
                              <div className='flex justify-between items-center gap-9'>
                                    <Link to={'/'} className='font-text'><hr />home</Link>
                                    <Link to={'/menu'} className='font-text'><hr />menu</Link>
                                    <Link to={'/about'} className='font-text'><hr />about us</Link>
                                    <Link to={'/product'} className='font-text'><hr />product</Link>
                                    <Link to={'/reviews'} className='font-text'><hr />reviews</Link>
                              </div>
                        </div>
                        {/* click menu */}
                        <div className='flex justify-between items-center gap-2'>
                              {/* login */}
                              <button className='login'>login</button>
                              <button className='md:hidden sm:block'>
                                    {
                                          isOpenNav ? 
                                          <MdOutlineCloseFullscreen size={25} className='text-black' onClick={()=> setIsOpenNav(!isOpenNav)}/>
                                          :
                                          <CiMenuFries size={25} className='text-black' onClick={()=> setIsOpenNav(!isOpenNav)}/>
                                    }
                              </button>
                        </div>
                  </main>
                  {/* menu-mobile */}
                  <div className={` w-full py-14 absolute md:hidden top-14 transition-all duration-300 bg-gradient-to-r from-blue-700 to-green-300 ${isOpenNav? 'left-0' : 'left-[590px]'}`}>
                              <div className='flex flex-col justify-between items-center space-y-4'>
                                    <Link to={'/'} className='font-text'><hr />home</Link>
                                    <Link to={'/menu'} className='font-text'><hr />menu</Link>
                                    <Link to={'/about'} className='font-text'><hr />about us</Link>
                                    <Link to={'/product'} className='font-text'><hr />product</Link>
                                    <Link to={'/reviews'} className='font-text'><hr />reviews</Link>
                              </div>
                        </div>
            </section>
      )
}

export default Navbar
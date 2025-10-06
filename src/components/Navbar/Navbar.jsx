import React, { useState, useEffect }  from 'react'
import Hamburger from 'hamburger-react'

function Navbar() {
    const [isOpen, setOpen] = useState(false)
    const [isTopOfPage, setIsTpOfPage] = useState(true);

    useEffect (() =>{
        const handleScroll = ()=>{
        if(window.scrollY === 0){ 
            setIsTpOfPage(true)
            console.log(isTopOfPage)
        };
        if(window.scrollY !== 0) setIsTpOfPage(false);
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  return (
    <section className='navbar'>
  <div className={` ${isTopOfPage ? "" : "bg-[#6b516d]/95 backdrop-blur-lg shadow-lg"} 
  md:px-12 sm:px-6 z-40 w-full fixed top-0 pt-3 pb-3 transition-all duration-500`}>

        <nav className='flex items-center justify-between'>
          <a className="logo" href="/">
  <img
  src="/Abi.jpeg"
  alt="logo"
  className="w-20 h-20 rounded-full object-cover object-top border-2 
             dark:border-white border-black shadow-lg 
             transition-all duration-300 hover:scale-110 relative top-2"
/>
</a>
            <div className={`nav-list lg:block absolute right-10 lg:relative lg:top-0 transition-all duration-100 ease-in ${isOpen ? "top-[50px]":"top-[-100px]"}`}>
                <ul className={`flex text-gray-300  ${isOpen? "flex-col space-y-5": "flex-row space-x-6"}`}>
                    <li className='hover:text-[#ec008c] transition-all duration-200 ease-in cursor-pointer'><a href="#about">About</a></li>
                    <li className='hover:text-[#ec008c] transition-all duration-200 ease-in cursor-pointer'><a href="#projects">Projects</a></li>
                    <li className='hover:text-[#ec008c] transition-all duration-200 ease-in cursor-pointer'><a href="#technologies">Technologies</a></li>
                    <li className='hover:text-[#ec008c] transition-all duration-200 ease-in cursor-pointer'><a href="#contact">Contact Me</a></li>
                </ul>
            </div>
            <div className='lg:hidden block'>
                <Hamburger toggled={isOpen} toggle={setOpen} />
            </div>
        </nav>
    </div>
    </section>
  )
}

export default Navbar
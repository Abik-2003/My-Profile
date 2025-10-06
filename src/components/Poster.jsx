import React from 'react'
import { AiOutlineArrowRight } from "react-icons/ai"
import { motion } from "framer-motion"

const Poster = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            viewport={{ once: true, amount: 0.5 }}
            whileInView={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:w-10/12 mx-auto w-11/12 orange-pink-gradient mt-20 mb-20 md:block hidden rounded-2xl shadow-lg"
        >
            <div className="grid sm:grid-cols-2 p-8">
                {/* Left Side Text */}
                <div className="w-10/12 mx-auto flex flex-col justify-center xl:text-4xl text-3xl text-white font-semibold">
                    <span>I'M AVAILABLE</span>
                    <span>AS A FRONTEND DEVELOPER</span>
                </div>

                {/* Right Side Content */}
                <div className="flex flex-col justify-center">
                    <p className="xl:text-[13px] text-[11px] w-10/12 mb-5 text-white/90 italic">
                        I’m seeking exciting opportunities as a Frontend Developer to grow my skills
                        and contribute to meaningful projects.
                        I’m eager to collaborate with creative teams and deliver impactful work.
                    </p>
                    <div className="w-32 h-10 flex items-center justify-center bg-white rounded-full hover:scale-105 transition-transform duration-200">
                        <a
                            href="#contact"  
                            className="text-[#301934] flex items-center justify-between xl:text-base text-[13px] font-semibold"
                        >
                            Hire Me <AiOutlineArrowRight className="ml-1" />
                        </a>
                    </div>


                </div>
            </div>
        </motion.div>
    )
}

export default Poster

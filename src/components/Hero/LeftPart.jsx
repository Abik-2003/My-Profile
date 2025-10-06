import React from "react";
import { motion } from "framer-motion";
import { AiOutlineArrowDown, AiFillGithub, AiFillLinkedin } from "react-icons/ai";

const LeftPart = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const item = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { type: "spring" } },
  };

  return (
    <div className="relative md:mt-0 mt-16">
      {/* Animated Text */}
      <motion.div
        className="space-y-5"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={item} className="pink-text-gradient">
          Hi there
        </motion.p>
        <motion.h1 className="xl:text-5xl md:text-3xl text-3xl" variants={item}>
          I'M <span className="blue-text-gradient">ABI</span>{" "}
        </motion.h1>
        <motion.h1 className="xl:text-5xl md:text-3xl text-3xl" variants={item}>
          FRONTEND <span className="uppercase">developer</span>{" "}
        </motion.h1>
      </motion.div>

      {/* Download CV Button */}
      <motion.a
        href="/ABI K Resume.pdf"
        download
       className="w-44 h-10 mt-10 bg-[#ec008c] hover:bg-pink-600 hover:w-48 hover:h-12 transition-all duration-150 rounded-xl flex items-center justify-center gap-2 text-white font-medium cursor-pointer"

        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <p className="flex items-center gap-2">
          Download CV <AiOutlineArrowDown className="text-lg" />
        </p>
      </motion.a>

      {/* Social Icons Section (Below CV Button) */}
      <motion.div
        className="flex items-center gap-6 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        {/* GitHub Icon */}
        <motion.a
          href="https://github.com/Abik-2003"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#24292F] hover:bg-[#333] w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl shadow-md transition-transform duration-200 hover:scale-110"
          whileTap={{ scale: 0.9 }}
        >
          <AiFillGithub />
        </motion.a>

        {/* LinkedIn Icon */}
        <motion.a
          href="https://www.linkedin.com/in/abik2003/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#0A66C2] hover:bg-[#0056A0] w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl shadow-md transition-transform duration-200 hover:scale-110"
          whileTap={{ scale: 0.9 }}
        >
          <AiFillLinkedin />
        </motion.a>
      </motion.div>

      
     

      {/* Scroll Down Indicator */}
      <div className="scroll-down relative hidden">
        <p className="-rotate-90 absolute -bottom-24 -right-8 text-slate-300">
          Scroll Down
        </p>
        <div className="absolute top-36 opacity-60 right-0 w-7 h-14 border-solid border-2 border-gray-500 rounded-2xl flex items-center justify-center">
          <a href="#about">
            <motion.div
              className="w-3 h-3 bg-gradient-to-t from-[#fc6767] to-[#ec008c] rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
            ></motion.div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default LeftPart;

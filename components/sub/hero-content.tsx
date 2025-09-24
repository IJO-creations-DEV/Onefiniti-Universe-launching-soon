"use client";

import { Variants, easeOut } from "framer-motion"; // 👈 import easing
import { motion } from "framer-motion";
import Image from "next/image";

export const slideInFromTop = (delay = 0): Variants => ({
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      delay,
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1], // ✅ valid easing
    },
  },
});

export const HeroContent = ({ isVisible = true }: { isVisible?: boolean }) => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
     className={`relative flex flex-col items-center justify-start min-h-screen w-full z-[20] text-center pt-20 ${
        isVisible ? "" : "hidden"
      }`}
    >
      {/* Company Logo */}
      <motion.div
        variants={slideInFromTop(0.1)}
        initial="hidden"
        animate="visible"
        className="mb-6"
      >
        <Image
          src="/logo.png"
          alt="Company Logo"
          width={200}
          height={200}
          className="mx-auto"
        />
      </motion.div>

      {/* Launching Soon */}
      <motion.h1
        variants={slideInFromTop(0.3)}
        initial="hidden"
        animate="visible"
        className="text-6xl md:text-8xl font-extrabold leading-tight pb-2
                   bg-gradient-to-r from-white via-gray-100 to-gray-300 
                   bg-clip-text text-transparent"
      >
        Launching Soon
      </motion.h1>
    </motion.div>
  );
};

"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// animation for top entrance
const slideInFromTop = (delay = 0) => ({
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { delay, duration: 0.8, ease: "easeOut" },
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
      <motion.div variants={slideInFromTop(0.1)} className="mb-6">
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
  className="text-6xl md:text-8xl font-extrabold leading-tight pb-2
             bg-gradient-to-r from-white via-gray-100 to-gray-300 
             bg-clip-text text-transparent"
>
  Launching Soon
</motion.h1>
    </motion.div>
  );
};

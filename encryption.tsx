"use client";

import { motion } from "framer-motion";
import { slideInFromTop } from "@/lib/motion";

const Encryption = () => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen w-full z-[20] text-center">
      <div className="absolute w-auto h-auto top-0 z-[5]">
<motion.div
  variants={slideInFromTop(0.3)}   // ✅ must CALL it
  initial="hidden"
  animate="visible"
  className="text-[40px] font-medium text-center text-gray-200"
>
  Performance{" "}
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
    Secure
  </span>
</motion.div>

      </div>
    </div>
  );
};

export default Encryption;

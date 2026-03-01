"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroParallax() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* Background */}
      <motion.div style={{ y }} className="absolute inset-0 bg-cover bg-center">
        <img
          src="https://images.unsplash.com/photo-1605106702844-1a4f3d1b7f9e"
          alt="Luxury Jewelry"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center text-white">
        <h1 className="text-6xl md:text-8xl font-serif">Luxury Jewelry</h1>
        <p className="mt-6 text-lg opacity-80">Crafted for timeless elegance</p>
      </div>
    </section>
  );
}

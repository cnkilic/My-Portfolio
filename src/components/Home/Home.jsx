import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Type from "./Type";

function Home() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  /* The scene scrolls slower than the page, which gives it depth */
  const sceneY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", reduceMotion ? "0%" : "25%"]
  );

  return (
    <section
      ref={sectionRef}
      id="Home"
      className="bg-dark-900 relative overflow-hidden"
      style={{ height: "100vh" }}
    >
      {/* ── Night sea scene: offsets keep the balloon clear of the text ── */}
      <motion.div
        className="absolute inset-y-0 left-0 w-full md:w-[112%] pointer-events-none z-0 bg-cover bg-[position:52%_50%] md:bg-center"
        style={{
          backgroundImage: 'url("/assets/images/homePageBg.jpg")',
          y: sceneY,
        }}
      />

      {/* ── Fade into the next section ── */}
      <div className="absolute inset-x-0 bottom-0 h-1/4 pointer-events-none z-0 bg-gradient-to-b from-transparent to-dark-900" />

      {/* ── Hero content ── */}
      <div className="flex flex-col justify-center items-center h-full p-6 relative z-10 [text-shadow:0_2px_12px_rgba(10,10,15,0.55)]">

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-6 md:mb-8"
        >
          <div className="absolute inset-0 bg-gradient-accent rounded-full blur-xl opacity-30 animate-glow-pulse" />
          <img
            className="relative rounded-full max-h-36 sm:max-h-40 md:max-h-44 lg:max-h-48 xl:max-h-48 2xl:max-h-52 ring-2 ring-accent-primary/30 ring-offset-4 ring-offset-dark-900"
            src="/assets/images/can-kilic.png"
            alt="Can Kılıç — Senior Frontend Developer"
          />
        </motion.div>

        {/* Hello World */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-semibold mb-2 md:mb-4 text-zinc-200 text-xl md:text-2xl xl:text-2xl 2xl:text-3xl"
        >
          Hello World!
          <span className="animate-[wawe_2.1s_ease-in-out_infinite] ml-3 inline-block origin-[70%_70%]">
            👋🏻
          </span>
        </motion.h2>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-3xl md:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-2 sm:mb-4 md:mb-6 text-zinc-100"
        >
          I'm Can Kılıç
        </motion.h1>

        {/* Typewriter */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-lg md:text-2xl xl:text-2xl 2xl:text-3xl font-medium mb-4 sm:mb-6 md:mb-8 text-zinc-100"
        >
          <Type />
        </motion.h2>

        {/* CTA Button */}
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99, 102, 241, 0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="text-sm md:text-base lg:text-lg 2xl:text-xl font-semibold rounded-full bg-gradient-accent py-2.5 2xl:py-3 px-8 md:px-10 text-white shadow-lg shadow-accent-primary/25 transition-all duration-300"
          href="#Projects"
        >
          View My Projects
        </motion.a>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-zinc-300 flex justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-accent-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;

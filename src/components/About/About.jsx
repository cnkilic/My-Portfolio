import React, { useEffect, useRef, useState } from "react";
import SkillsSphere from "./SkillsSphere";
import { motion, useInView } from "framer-motion";

function CountUp({ end, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 20, suffix: "+", label: "Internal Apps Supported" },
  { value: 60, suffix: "+", label: "Shared Modules Documented" },
  { value: 35, suffix: "+", label: "Technologies" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function About() {
  return (
    <section id="About" className="bg-dark-800 relative">
      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container max-w-full py-12 md:py-16 xl:py-24 section-padding">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12 lg:mb-16"
        >
          <h2 className="text-sm font-semibold text-accent-primary uppercase tracking-widest mb-3">
            Get to Know Me
          </h2>
          <h1 className="text-2xl md:text-3xl xl:text-4xl font-bold text-zinc-100">
            About Me <span className="text-gradient">&</span> My Skills
          </h1>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 md:mb-16"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="glass rounded-2xl p-5 text-center hover:glow-border transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-1">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs md:text-sm text-zinc-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 justify-between items-center">
          {/* Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col justify-center"
          >
            <motion.div
              variants={itemVariants}
              className="mb-5 text-sm md:text-base xl:text-lg 2xl:text-xl font-semibold text-zinc-200"
            >
              Welcome to my portfolio page! My name is Can Kılıç, and I am a
              senior frontend developer from Turkey.
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mb-5 text-ssm md:text-sm xl:text-base 2xl:text-lg text-zinc-300"
            >
              I'm passionate about cutting-edge, pixel-perfect, responsive user
              interfaces and dynamic user experiences.
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <div className="mb-4 text-ssm md:text-sm xl:text-base 2xl:text-lg font-medium text-zinc-400">
                My journey in software development started after my graduation
                in Civil Engineering at METU. I gathered my courage to make the
                switch to software and dedicated all my free time to full-stack
                courses. After acquiring basic knowledge about the industry, I
                moved on to specialize in Front-End development using the
                ReactJS library.
              </div>
              <div className="mb-4 text-ssm md:text-sm xl:text-base 2xl:text-lg font-medium text-zinc-400">
                Currently, I work as a Senior Frontend Developer at OBSS for
                Garanti BBVA Teknoloji, where I design and maintain the shared
                React/TypeScript component platform behind 20+ internal
                applications, lead test automation, and build the documentation
                that powers AI-assisted development. Before that, I spent two
                and a half years at Inavitas building energy management and
                SCADA products.
              </div>
              <div className="mb-4 text-ssm md:text-sm xl:text-base 2xl:text-lg font-medium text-zinc-400">
                In my free time, I stay current by building side projects and
                learning new technologies. In 2026, I completed the{" "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://ude.my/UC-382adf6d-8b58-4620-a90f-37428e93d6b8"
                  className="text-accent-light hover:underline"
                >
                  AI Engineer Agentic Track
                </a>{" "}
                course on AI agents and the Model Context Protocol.
              </div>
              <div className="text-ssm md:text-sm xl:text-base 2xl:text-lg font-medium text-zinc-400">
                I am always eager to take on new challenges that allow me to
                utilize my skills and experience while offering opportunities
                for growth and advancement. If you're interested in
                collaborating or learning more about my work, feel free to get
                in touch with me.
              </div>
            </motion.div>
          </motion.div>

          {/* Skills Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            <div className="absolute inset-0 bg-accent-primary/5 rounded-full blur-[80px] pointer-events-none" />
            <SkillsSphere />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;

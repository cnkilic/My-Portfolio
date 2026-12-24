import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AiFillInstagram, AiFillMail } from "react-icons/ai";
import { motion } from "framer-motion";

const links = [
  {
    href: "mailto:canklc9598@gmail.com",
    icon: AiFillMail,
    label: "Email",
  },
  {
    href: "https://github.com/cnkilic",
    icon: FaGithub,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/can-kilicc-",
    icon: FaLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://www.instagram.com/cn_klc_/",
    icon: AiFillInstagram,
    label: "Instagram",
  },
];

function AnchorLinks() {
  return (
    <div className="fixed bottom-0 left-3 md:left-5 lg:left-7 xl:left-9 flex-col justify-center items-center hidden md:flex z-30 gap-3 pb-4">
      {links.map(({ href, icon: Icon, label }, i) => (
        <motion.a
          key={label}
          href={href}
          rel="noopener noreferrer"
          target="_blank"
          aria-label={label}
          title={label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 + i * 0.1, duration: 0.4 }}
          whileHover={{ x: 4, scale: 1.15 }}
          className="w-8 h-8 glass-light rounded-lg flex items-center justify-center text-zinc-300 hover:text-accent-light border border-zinc-700/50 hover:border-accent-primary/40 transition-colors duration-200"
        >
          <Icon className="w-4 h-4" />
        </motion.a>
      ))}

      {/* Vertical line */}
      <div className="w-px h-16 lg:h-20 2xl:h-24 bg-gradient-to-b from-accent-primary/60 to-transparent mt-1" />
    </div>
  );
}

export default AnchorLinks;

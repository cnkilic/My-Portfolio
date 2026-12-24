import React from "react";
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { AiFillInstagram, AiFillMail } from "react-icons/ai";
import { motion } from "framer-motion";

const socialLinks = [
  { href: "https://www.linkedin.com/in/can-kilicc-", icon: FaLinkedin, label: "LinkedIn" },
  { href: "https://github.com/cnkilic", icon: FaGithub, label: "GitHub" },
  { href: "mailto:canklc9598@gmail.com", icon: AiFillMail, label: "Email" },
  { href: "https://www.instagram.com/cn_klc_", icon: AiFillInstagram, label: "Instagram" },
];

function Footer() {
  return (
    <div className="bg-dark-800 border-t border-zinc-800/60 py-5 flex-wrap md:flex-nowrap flex flex-col sm:flex-row justify-center items-center sm:justify-between section-padding gap-3">
      <div className="font-medium text-xs md:text-sm text-zinc-500">
        Designed & Developed by{" "}
        <span className="text-gradient font-semibold">Can Kılıç</span>
      </div>

      <div className="text-xs md:text-sm text-zinc-600 flex items-center gap-1.5">
        Made with <FaHeart className="text-accent-primary w-3 h-3" /> © 2026 CK
      </div>

      <div className="flex gap-3 md:gap-4">
        {socialLinks.map(({ href, icon: Icon, label }) => (
          <motion.a
            key={label}
            href={href}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={label}
            whileHover={{ y: -3, scale: 1.15 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="text-zinc-500 hover:text-accent-light transition-colors duration-200"
          >
            <Icon className="w-4 h-4" />
          </motion.a>
        ))}
      </div>
    </div>
  );
}

export default Footer;

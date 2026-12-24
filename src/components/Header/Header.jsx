import React, { useState, useEffect } from "react";
import { FaDownload } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "#About" },
  { label: "Projects", href: "#Projects" },
  { label: "Experiences", href: "#Experiences" },
  { label: "Contact", href: "#Contact" },
];

function Header() {
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [currentScrollPosition, setCurrentScrollPosition] = useState(0);
  const [visible, setVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      setCurrentScrollPosition(currentScrollPos);

      if (currentScrollPos > prevScrollPos && currentScrollPos > 30) {
        setVisible(true);
        setIsMobileMenuOpen(false);
      } else {
        setVisible(true);
      }

      setPrevScrollPos(currentScrollPos);

      // Scroll spy
      const sections = ["Home", "About", "Projects", "Experiences", "Contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isScrolled = currentScrollPosition > 30;

  return (
    <>
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? "glass shadow-lg shadow-black/20" : "bg-transparent"
        }`}
      >
        <div className="max-w-full mx-auto py-4 px-4 sm:px-8 md:px-16 lg:px-20 xl:px-24 2xl:px-32 flex justify-between items-center">
          <div className="logo">
            <a href="#Home" className="group">
              <h1 className="text-lg md:text-xl xl:text-xl 2xl:text-2xl font-bold text-zinc-100 group-hover:text-gradient transition-all duration-300">
                Can<span className="text-accent-primary">.dev</span>
              </h1>
            </a>
          </div>

          <div className="flex items-center">
            <ul className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className={`relative px-4 lg:px-5 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:text-accent-light ${
                      activeSection === link.label.replace("#", "")
                        ? "text-accent-primary"
                        : "text-zinc-300"
                    }`}
                    href={link.href}
                  >
                    {link.label}
                    {activeSection === link.label && (
                      <motion.div
                        layoutId="activeSection"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-primary"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                </li>
              ))}
              <li className="ml-2">
                <a
                  className="bg-gradient-accent flex flex-row gap-2 md:gap-3 rounded-full px-5 lg:px-6 py-2 text-sm font-semibold text-white hover:opacity-90 hover:shadow-lg hover:shadow-accent-primary/20 transition-all duration-300"
                  href="/Can_Kilic_CV.pdf"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Resume</span>
                  <span className="flex items-center">
                    <FaDownload />
                  </span>
                </a>
              </li>
            </ul>

            {/* Mobile hamburger */}
            <button
              className="flex flex-col gap-1.5 md:hidden focus:outline-none w-8 z-50"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={
                  isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }
                }
                className="w-6 h-0.5 bg-zinc-100 block origin-center"
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-0.5 bg-zinc-100 block"
              />
              <motion.span
                animate={
                  isMobileMenuOpen
                    ? { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0 }
                }
                className="w-6 h-0.5 bg-zinc-100 block origin-center"
              />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-30 glass flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a
                    className="text-2xl font-semibold text-zinc-200 hover:text-accent-primary transition-colors"
                    href={link.href}
                    onClick={toggleMobileMenu}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
              >
                <a
                  className="bg-gradient-accent flex items-center gap-2 rounded-full px-6 py-2.5 text-white font-semibold hover:opacity-90 transition-all"
                  href="/Can_Kilic_CV.pdf"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Resume</span>
                  <FaDownload />
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;

import React, { useRef, useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaCheckCircle } from "react-icons/fa";
import { AiFillInstagram, AiFillMail } from "react-icons/ai";
import { MdError } from "react-icons/md";
import { Parallax, ParallaxLayer } from "@react-spring/parallax";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/can-kilicc-",
    icon: FaLinkedin,
    label: "LinkedIn",
    color: "hover:text-blue-400",
  },
  {
    href: "https://github.com/cnkilic",
    icon: FaGithub,
    label: "GitHub",
    color: "hover:text-zinc-100",
  },
  {
    href: "mailto:canklc9598@gmail.com",
    icon: AiFillMail,
    label: "Email",
    color: "hover:text-accent-light",
  },
  {
    href: "https://www.instagram.com/cn_klc_",
    icon: AiFillInstagram,
    label: "Instagram",
    color: "hover:text-pink-400",
  },
];

function Contact() {
  const ref = useRef();
  const formRef = useRef();
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState("success");
  const [isLoading, setIsLoading] = useState(false);
  const [showParalax, setShowParalax] = useState(window.innerWidth >= 1026);

  useEffect(() => {
    const handleResize = () => setShowParalax(window.innerWidth >= 1170);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsLoading(true);

    const name = formRef.current[0].value;
    const email = formRef.current[1].value;
    const subject = formRef.current[2].value;
    const message = formRef.current[3].value;

    emailjs
      .send(
        "service_43xdbas",
        "template_jdtr4ku",
        {
          from_name: name,
          from_email: email,
          from_subject: subject,
          from_message: message,
        },
        "y_UzT6zRxPjYDzzCn"
      )
      .then(
        () => {
          setIsLoading(false);
          setFormModalOpen(true);
          setModalContent("success");
          formRef.current.reset();
        },
        () => {
          setIsLoading(false);
          setFormModalOpen(true);
          setModalContent("error");
        }
      );
  };

  const inputClass =
    "w-full py-2.5 px-4 rounded-xl border border-zinc-700 bg-dark-700 text-zinc-200 placeholder-zinc-500 text-sm focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all duration-300";

  return (
    <>
      <div className="h-screen" id="Contact">
        <Parallax ref={ref} pages={showParalax ? 1.02 : 1.0}>
          {/* Background image */}
          <ParallaxLayer
            offset={0}
            speed={5}
            factor={1.5}
            style={{
              backgroundImage: `url("/assets/images/dunya2.webp")`,
              backgroundPosition: "center",
              backgroundSize: "cover",
              height: "1300px",
              opacity: 0.4,
            }}
          />

          {/* Dark overlay */}
          <ParallaxLayer
            offset={0}
            speed={5}
            factor={1.5}
            style={{
              height: "1300px",
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.25) 0%, rgba(6,182,212,0.2) 100%)",
            }}
          />

          {/* Content */}
          <ParallaxLayer
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <section className="w-full">
              <div className="container max-w-5xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7 }}
                  className="glass rounded-2xl border border-accent-primary/20 shadow-2xl shadow-black/50 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 p-6 sm:p-8 lg:p-10"
                >
                  {/* ── Form Side ── */}
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-zinc-100 mb-6">
                      Send A Message
                    </h2>
                    <form
                      ref={formRef}
                      onSubmit={handleSubmit}
                      className="flex flex-col gap-4"
                    >
                      <input
                        className={inputClass}
                        type="text"
                        id="contact-name"
                        name="from_name"
                        placeholder="Your Name"
                        required
                      />
                      <input
                        className={inputClass}
                        type="email"
                        id="contact-email"
                        name="from_email"
                        placeholder="Your Email"
                        required
                      />
                      <input
                        className={inputClass}
                        type="text"
                        id="contact-subject"
                        name="from_subject"
                        placeholder="Subject"
                        required
                      />
                      <textarea
                        className={`${inputClass} h-28 sm:h-32 md:h-36 resize-none`}
                        id="contact-message"
                        name="from_message"
                        placeholder="Write something here..."
                      />
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-gradient-accent text-white font-semibold rounded-xl py-2.5 px-6 text-sm hover:opacity-90 hover:shadow-lg hover:shadow-accent-primary/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
                        type="submit"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </motion.button>
                    </form>
                  </div>

                  {/* ── Info Side ── */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-zinc-100 mb-4">
                        Get in Touch
                      </h2>
                      <p className="text-zinc-400 text-ssm md:text-sm xl:text-base leading-relaxed mb-6">
                        Whether you want to get in touch, talk about a project
                        collaboration, or just say hi, I'd love to hear from you.
                        Simply fill the form and send me an email, or reach out
                        via these platforms.
                      </p>

                      {/* Social icons */}
                      <div className="flex gap-4">
                        {socialLinks.map(({ href, icon: Icon, label, color }) => (
                          <a
                            key={label}
                            href={href}
                            rel="noopener noreferrer"
                            target="_blank"
                            aria-label={label}
                            title={label}
                          >
                            <motion.div
                              whileHover={{ y: -4, scale: 1.1 }}
                              transition={{ type: "spring", stiffness: 400, damping: 20 }}
                              className={`w-10 h-10 glass-light rounded-xl flex items-center justify-center text-zinc-400 ${color} transition-colors duration-200 border border-zinc-700 hover:border-accent-primary/40`}
                            >
                              <Icon className="w-5 h-5" />
                            </motion.div>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Quick contact info */}
                    <div className="mt-8 pt-6 border-t border-zinc-700/50">
                      <a
                        href="mailto:canklc9598@gmail.com"
                        className="text-accent-light text-sm hover:underline flex items-center gap-2"
                      >
                        <AiFillMail className="w-4 h-4" />
                        canklc9598@gmail.com
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>
          </ParallaxLayer>
        </Parallax>
      </div>

      {/* ── Success / Error Modal ── */}
      <AnimatePresence>
        {formModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setFormModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass border border-accent-primary/20 rounded-2xl p-8 max-w-sm w-full mx-4 text-center"
            >
              {modalContent === "success" ? (
                <>
                  <FaCheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-zinc-100 mb-2">Thank You!</h3>
                  <p className="text-zinc-400 mb-6">Your message has been sent successfully!</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFormModalOpen(false)}
                    className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 py-2.5 rounded-full transition-colors"
                  >
                    Close
                  </motion.button>
                </>
              ) : (
                <>
                  <MdError className="w-16 h-16 text-red-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-zinc-100 mb-2">Sorry!</h3>
                  <p className="text-zinc-400 mb-6">Something went wrong. Please try again.</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFormModalOpen(false)}
                    className="bg-red-500 hover:bg-red-400 text-white font-semibold px-8 py-2.5 rounded-full transition-colors"
                  >
                    Try Again
                  </motion.button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Contact;

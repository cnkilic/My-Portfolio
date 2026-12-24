import React from "react";
import { FaGithub, FaLock } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import ClientReview from "./ClientReview";
import ImageGallery from "./ImageGallery";

function Sample({
  title,
  descriptions,
  review,
  techStacks,
  gitHubLink,
  externalLink,
  image,
  images,
  imgLocation,
  index,
}) {
  const isRight = imgLocation === "right";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
      className="mb-16 md:mb-20"
    >
      <div className="grid grid-cols-12 gap-6 items-center">
        {/* Text Column */}
        <div
          className={`col-span-12 lg:col-span-5 flex flex-col gap-5 items-center lg:items-start m-auto w-full sm:w-10/12 md:w-9/12 lg:w-full ${
            isRight ? "order-3 lg:order-1" : "order-3"
          }`}
        >
          <div className="text-base md:text-lg xl:text-xl 2xl:text-2xl font-bold text-zinc-100">
            {title}
          </div>

          <div className="glass rounded-xl p-4 flex flex-col gap-3 text-ssm md:text-sm xl:text-base 2xl:text-lg text-zinc-300">
            {descriptions.map((description, i) => (
              <div key={i}>{description}</div>
            ))}
          </div>

          {/* Client review */}
          {review && <ClientReview {...review} />}

          {/* Tech badges */}
          <div className="flex flex-row gap-2 flex-wrap text-xxs md:text-xs xl:text-sm">
            {techStacks.map((tech, i) => (
              <span
                key={i}
                className="tech-badge rounded-full bg-dark-600 border border-accent-primary/20 text-accent-light px-2.5 md:px-3 py-1 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Link icons */}
          <div className="flex flex-row gap-4">
            {gitHubLink ? (
              <a
                href={gitHubLink}
                rel="noopener noreferrer"
                target="_blank"
                aria-label={`${title} GitHub repository`}
              >
                <FaGithub className="w-6 h-6 text-zinc-400 hover:text-zinc-100 hover:-translate-y-1 transition-all duration-200" />
              </a>
            ) : (
              <span title="Private repository" className="flex items-center gap-1 text-zinc-600 text-xs">
                <FaLock className="w-4 h-4" />
                <span>Private</span>
              </span>
            )}
            <a
              href={externalLink}
              rel="noopener noreferrer"
              target="_blank"
              aria-label={`${title} live demo`}
            >
              <BiLinkExternal className="w-6 h-6 text-zinc-400 hover:text-accent-light hover:-translate-y-1 transition-all duration-200" />
            </a>
          </div>
        </div>

        <div className="col-span-1 order-2 hidden lg:block" />

        {/* Image Column with Tilt */}
        <div
          className={`col-span-12 lg:col-span-6 px-0 sm:px-10 md:px-16 lg:px-0 ${
            isRight ? "order-1 lg:order-3" : "order-1"
          }`}
        >
          {images ? (
            <ImageGallery images={images} title={title} href={externalLink} />
          ) : (
            <Tilt
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              glareEnable={true}
              glareMaxOpacity={0.08}
              glareColor="#6366f1"
              glarePosition="all"
              scale={1.02}
              transitionSpeed={1500}
            >
              <a
                href={externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl overflow-hidden ring-1 ring-accent-primary/20 shadow-2xl shadow-black/40 hover:ring-accent-primary/40 transition-all duration-300"
              >
                <img
                  src={image}
                  alt={`${title} screenshot`}
                  className="w-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </a>
            </Tilt>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default Sample;

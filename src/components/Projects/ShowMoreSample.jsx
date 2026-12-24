import React from "react";
import { FaGithub } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";

function ShowMoreSample({
  title,
  descriptions,
  techStacks,
  gitHubLink,
  externalLink,
  image,
}) {
  return (
    <div className="glass card-shine flex flex-col rounded-2xl border border-accent-primary/10 hover:border-accent-primary/30 hover:shadow-xl hover:shadow-accent-primary/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full">
      {/* Image */}
      <a href={externalLink} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
        <img
          className="rounded-t-2xl w-full object-cover hover:scale-105 transition-transform duration-500"
          src={image}
          alt={`${title} screenshot`}
        />
      </a>

      {/* Content */}
      <div className="p-5 flex flex-col gap-4 flex-1">
        <div className="flex flex-row justify-between items-start">
          <div className="text-sm md:text-base font-bold text-zinc-100">{title}</div>
          <div className="flex gap-3 items-center flex-shrink-0 ml-2">
            {gitHubLink && (
              <a href={gitHubLink} rel="noopener noreferrer" target="_blank" aria-label={`${title} GitHub`}>
                <FaGithub className="w-4 h-4 text-zinc-400 hover:text-zinc-100 hover:-translate-y-0.5 transition-all duration-200" />
              </a>
            )}
            <a href={externalLink} rel="noopener noreferrer" target="_blank" aria-label={`${title} live demo`}>
              <BiLinkExternal className="w-4 h-4 text-zinc-400 hover:text-accent-light hover:-translate-y-0.5 transition-all duration-200" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-xs md:text-ssm text-zinc-400 flex-1">
          {descriptions.map((d, i) => (
            <div key={i}>{d}</div>
          ))}
        </div>

        <div className="flex flex-row gap-1.5 flex-wrap">
          {techStacks.map((tech, i) => (
            <span
              key={i}
              className="tech-badge text-xxs rounded-full bg-dark-600 border border-accent-primary/15 text-accent-light/80 px-2 py-0.5"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ShowMoreSample;

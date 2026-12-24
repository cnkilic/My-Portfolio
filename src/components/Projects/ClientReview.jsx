import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

function ClientReview({ quote, rating, source, link }) {
  const [expanded, setExpanded] = useState(false);
  const { start, middle, highlight, end } = quote;

  return (
    <figure className="w-full border-l-2 border-accent-primary pl-4 text-ssm md:text-sm xl:text-base text-zinc-300">
      <blockquote className="italic">
        “{start}{" "}
        {expanded ? (
          <>
            {middle} {highlight} {end}”
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-expanded={false}
              aria-label="Read the full review"
              title="Read the full review"
              className="px-1 rounded text-accent-light hover:bg-accent-primary/20 transition-colors duration-200"
            >
              […]
            </button>{" "}
            {highlight}”
          </>
        )}
      </blockquote>
      {expanded && (
        <button
          type="button"
          onClick={() => setExpanded(false)}
          aria-expanded={true}
          className="mt-1 text-xs md:text-sm text-accent-light hover:underline"
        >
          Show less
        </button>
      )}
      <figcaption className="mt-2 flex flex-wrap items-center gap-2 text-xs md:text-sm text-zinc-400">
        <span
          role="img"
          aria-label={`Rated ${rating} out of 5`}
          className="flex items-center gap-0.5 text-amber-400"
        >
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className="w-3.5 h-3.5" />
          ))}
          <span className="ml-1 font-semibold text-zinc-100">{rating}</span>
        </span>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent-light hover:underline"
        >
          {source}
        </a>
      </figcaption>
    </figure>
  );
}

export default ClientReview;

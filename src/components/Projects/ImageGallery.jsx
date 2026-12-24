import React, { useEffect, useRef, useState } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

const MAX_DOTS = 5;

function ImageGallery({ images, title, href }) {
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const draggedRef = useRef(false);
  const restoreRef = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => () => clearTimeout(restoreRef.current), []);

  const goTo = (next) => {
    const track = trackRef.current;
    const target = Math.max(0, Math.min(images.length - 1, next));
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    track.scrollTo({
      left: target * track.clientWidth,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  /* Touch and trackpad scroll natively; these handlers add mouse dragging */
  const handlePointerDown = (e) => {
    draggedRef.current = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    clearTimeout(restoreRef.current);
    const track = trackRef.current;
    dragRef.current = {
      x: e.clientX,
      left: track.scrollLeft,
      start: Math.round(track.scrollLeft / track.clientWidth),
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!draggedRef.current) {
      if (Math.abs(dx) < 6) return;
      draggedRef.current = true;
      trackRef.current.setPointerCapture(e.pointerId);
      trackRef.current.style.scrollSnapType = "none";
    }
    trackRef.current.scrollLeft = drag.left - dx;
  };

  const handlePointerEnd = (e) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || !draggedRef.current) return;
    const dx = e.clientX - drag.x;
    goTo(drag.start + (Math.abs(dx) > 50 ? -Math.sign(dx) : 0));
    /* Snapping comes back once the smooth scroll has settled */
    restoreRef.current = setTimeout(() => {
      if (trackRef.current) trackRef.current.style.scrollSnapType = "";
    }, 600);
  };

  const handleClickCapture = (e) => {
    if (!draggedRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    draggedRef.current = false;
  };

  const firstDot = Math.max(
    0,
    Math.min(index - Math.floor(MAX_DOTS / 2), images.length - MAX_DOTS)
  );
  const dots = images
    .map((_, i) => i)
    .slice(firstDot, firstDot + MAX_DOTS);

  const isSmallDot = (i) =>
    (i === firstDot && firstDot > 0) ||
    (i === firstDot + MAX_DOTS - 1 && i < images.length - 1);

  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 hidden md:flex w-7 h-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/70 transition-opacity duration-200";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
      className="group relative rounded-xl overflow-hidden ring-1 ring-accent-primary/20 shadow-2xl shadow-black/40 hover:ring-accent-primary/40 transition-shadow duration-300"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClickCapture={handleClickCapture}
        className="flex overflow-x-auto overscroll-x-contain snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <a
            key={image}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            tabIndex={i === index ? 0 : -1}
            className="w-full flex-shrink-0 snap-center snap-always"
          >
            <img
              src={image}
              alt={`${title} screenshot ${i + 1} of ${images.length}`}
              loading={i === 0 ? "eager" : "lazy"}
              draggable={false}
              className="w-full aspect-[20/11] object-cover object-top"
            />
          </a>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous screenshot"
        onClick={() => goTo((index - 1 + images.length) % images.length)}
        className={`${arrowClass} left-3`}
      >
        <MdChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        aria-label="Next screenshot"
        onClick={() => goTo((index + 1) % images.length)}
        className={`${arrowClass} right-3`}
      >
        <MdChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center rounded-full bg-zinc-500/70 px-1">
        {dots.map((i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show screenshot ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className="w-3 h-4 flex items-center justify-center"
          >
            <span
              className={`rounded-full transition-all duration-200 ${
                isSmallDot(i) ? "w-[3px] h-[3px]" : "w-[5px] h-[5px]"
              } ${i === index ? "bg-zinc-900" : "bg-white"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ImageGallery;

import React, { useState } from "react";
import { MdExpandMore, MdExpandLess } from "react-icons/md";
import ShowMoreSample from "./ShowMoreSample";
import { motion, AnimatePresence } from "framer-motion";

function ShowMore({ showMoreData }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div>
      <AnimatePresence>
        {showMore && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 mb-10">
              {showMoreData.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <ShowMoreSample {...item} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Divider toggle */}
      <div
        onClick={() => setShowMore(!showMore)}
        className="flex flex-row items-center cursor-pointer group"
      >
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
        <div className="flex items-center gap-2 px-6 py-2 mx-4 rounded-full border border-zinc-700 group-hover:border-accent-primary/50 group-hover:text-accent-light transition-all duration-300 text-zinc-400 text-sm font-medium">
          <span>Show {showMore ? "Less" : "More"}</span>
          <motion.div
            animate={{ rotate: showMore ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <MdExpandMore className="w-5 h-5" />
          </motion.div>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
      </div>
    </div>
  );
}

export default ShowMore;

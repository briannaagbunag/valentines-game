"use client";

import { useState } from "react";
import QuestionRound from "@/components/question";
import MemoryGame from "@/components/memory";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [stage, setStage] = useState("questions");

  const pageTransition = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.5 },
  };

  return (
    <AnimatePresence mode="wait">
      {stage === "questions" && (
        <motion.div
          key="questions"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageTransition}
        >
          <QuestionRound onComplete={() => setStage("memory")} />
        </motion.div>
      )}

      {stage === "memory" && (
        <motion.div
          key="memory"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageTransition}
        >
          <MemoryGame onComplete={() => setStage("final")} />
        </motion.div>
      )}

      {stage === "final" && (
        <motion.div
          key="final"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageTransition}
          className="flex flex-col items-center justify-center min-h-screen bg-red-700 text-white px-4 py-6 space-y-4 sm:space-y-6"
        >
          {/* Headings with responsive text */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-pixel text-center">
            Dear Prince,
          </h1>

          {/* Responsive Spotify embed */}
          <div className="w-full max-w-xs sm:max-w-sm">
            <iframe
              src="https://open.spotify.com/embed/track/1lORkxEMmsCZqhoxcmk3A3"
              width="100%"
              height="380"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              className="rounded-lg"
            ></iframe>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-pixel text-center mt-2">
            my bestfriend, <p></p> Happy Valentine’s Day
          </h1>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-pixel text-center">
            ily always 💘
          </h1>
        </motion.div>
      )}
    </AnimatePresence>
    
  );
}

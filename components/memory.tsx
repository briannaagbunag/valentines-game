"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  onComplete: () => void;
};

type CardType = {
  id: number;
  src: string;
  matched: boolean;
};

export default function MemoryGame({ onComplete }: Props) {
  const images = [
    "/images/photo1.jpg",
    "/images/photo2.jpg",
    "/images/photo3.jpg",
  ];

  const createShuffledCards = () => {
    const duplicated = [...images, ...images];

    return duplicated
      .map((src, index) => ({
        id: index,
        src,
        matched: false,
      }))
      .sort(() => Math.random() - 0.5);
  };

  const [cards, setCards] = useState<CardType[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);

  useEffect(() => {
    setCards(createShuffledCards());
  }, []);

  const handleFlip = (index: number) => {
    if (flipped.length === 2) return;
    if (flipped.includes(index)) return;
    if (cards[index].matched) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;

      if (cards[first].src === cards[second].src) {
        const updatedCards = [...cards];
        updatedCards[first].matched = true;
        updatedCards[second].matched = true;

        setTimeout(() => {
          setCards(updatedCards);
          setFlipped([]);
          setMatchedCount((prev) => prev + 1);
        }, 600);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 800);
      }
    }
  };

  useEffect(() => {
    if (matchedCount === 3) {
      setTimeout(() => {
        onComplete();
      }, 800);
    }
  }, [matchedCount, onComplete]);

  return (
    <div className="min-h-screen bg-red-200 flex flex-col items-center justify-center px-4 py-6">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-red-600 mb-8 text-center">
        Match Our Memories 💕
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 w-full max-w-md">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || card.matched;

          return (
            <div
              key={card.id}
              onClick={() => handleFlip(index)}
              className="relative w-full aspect-square cursor-pointer"
            >
              <div
                className={`card-inner duration-500 ${
                  isFlipped ? "flipped" : ""
                }`}
              >
                {/* Front */}
                <div className="card-face card-front bg-red-500 text-white flex items-center justify-center text-2xl rounded-xl">
                  ❤️
                </div>

                {/* Back */}
                <div className="card-face card-back rounded-xl overflow-hidden">
                  <Image
                    src={card.src}
                    alt="memory"
                    fill
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

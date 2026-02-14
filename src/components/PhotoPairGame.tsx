"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

// 18 images
const images = [
  "/game-photos/1.jpg",
  "/game-photos/2.jpg",
  
  "/game-photos/3.jpg",
  
  "/game-photos/4.jpg",
  
  "/game-photos/5.jpg",
  
  "/game-photos/6.jpg",
  
  "/game-photos/7.jpg",
  
  "/game-photos/8.jpg",
  
  "/game-photos/9.png",
  
  "/game-photos/10.jpg",
  "/game-photos/11.png",
  "/game-photos/12.png",
  "/game-photos/13.png",
  "/game-photos/14.png",
  "/game-photos/15.png",
  "/game-photos/16.png",
  "/game-photos/17.png",
  "/game-photos/18.png",
  "/game-photos/19.png",
  "/game-photos/20.png",
];

// Create 18 pairs of images (36 images in total)
// const imagePairs = images.flatMap((image) => [image, image]);
const imagePairs = images

const shuffleArray = (array: string[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const heartLayout = [
  [null, 0, 1, null, 2, 3, null],   // Top curves (4 items)
  [4, 5, 6, 7, 8, 9, 10],          // Widest section (7 items)
  [null, 11, 12, 13, 14, 15, null], // Tapering (5 items)
  [null, null, 16, 17, 18, null, null], // Near the point (3 items)
  [null, null, null, 19, null, null, null], // The point (1 item)
];

type ValentinesProposalProps = {
  handleShowProposal: () => void;
};
export default function PhotoPairGame({ handleShowProposal }: ValentinesProposalProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [incorrect, setIncorrect] = useState<number[]>([]);
  // Initialize with the 20 unique images
  const [shuffledImages] = useState(() => [...images]);

  const handleClick = async (index: number) => {
    if (selected.length === 2 || matched.includes(index) || selected.includes(index)) return;

    if (selected.length === 1) {
      const firstIndex = selected[0];
      setSelected((prev) => [...prev, index]);

      // Extract numbers from filenames (e.g., "11.png" -> 11)
      const getNum = (path: string) => parseInt(path.match(/\d+/)?.[0] || "0");
      const num1 = getNum(shuffledImages[firstIndex]);
      const num2 = getNum(shuffledImages[index]);

      // Match if one is exactly 10 more than the other (1 & 11, 2 & 12, etc.)
      if (Math.abs(num1 - num2) === 10) {
        setMatched((prev) => [...prev, firstIndex, index]);
        setSelected([]);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIncorrect([firstIndex, index]);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIncorrect([]);
        setSelected([]);
      }
    } else {
      setSelected([index]);
    }
  };

  useEffect(() => {
    console.log("Matched pairs:", matched.length / 2);
    if (matched.length === 20) { // All 20 images matched
      console.log("All pairs matched! Showing proposal...");
      handleShowProposal();
    }
  }, [matched, handleShowProposal]);
// export default function PhotoPairGame({
//   handleShowProposal,
// }: ValentinesProposalProps) {
//   const [selected, setSelected] = useState<number[]>([]);
//   const [matched, setMatched] = useState<number[]>([]);
//   const [incorrect, setIncorrect] = useState<number[]>([]);
//   const [shuffledImages] = useState(() => shuffleArray([...images]));

//   const handleClick = async (index: number) => {
//     if (selected.length === 2 || matched.includes(index) || selected.includes(index)) return;

//     if (selected.length === 1) {
//       const firstIndex = selected[0];
//       setSelected((prev) => [...prev, index]);

//      const id1 = parseInt(images[firstIndex].match(/\d+/)[0]);
//       const id2 = parseInt(images[index].match(/\d+/)[0]);

//     if (Math.abs(id1 - id2) === 10) {
//         setMatched((prev) => [...prev, firstIndex, index]);
//         setSelected([]);
//     }else {
//         await new Promise((resolve) => setTimeout(resolve, 1000)); // Wait 1 second

//         setIncorrect([firstIndex, index]);
//         setTimeout(() => setIncorrect([]), 1000); // Clear incorrect after 1 second
//         setTimeout(() => setSelected([]), 1000);
//       }
//     } else {
//       setSelected([index]);
//     }
//   };

//   // Check if game is won
//   useEffect(() => {
//     if (matched.length === imagePairs.length) {
//       handleShowProposal();
//     }
//   }, [matched, handleShowProposal]);
  

  return (
    <div className="grid grid-cols-7 gap-1 lg:gap-2 max-w-[95vw] mx-auto place-items-center">
      {/* Image preload */}
      <div className="hidden">
        {images.map((image, i) => (
          <Image
            key={i}
            src={image}
            alt={`Image ${i + 1}`}
            fill
            className="object-cover"
            priority
          />
        ))}
      </div>

      {heartLayout.flat().map((index, i) =>
        index !== null ? (
          <motion.div
            key={i}
            className="w-[14vh] h-[14vh] lg:w-32 lg:h-32 relative cursor-pointer"
            whileHover={{ scale: 1.1 }}
            onClick={() => handleClick(index)}
            style={{ perspective: "1000px" }} // Add perspective for 3D effect
          >
            {/* Back of the card */}
            {!selected.includes(index) && !matched.includes(index) && (
              <motion.div
                className="w-full h-full bg-gray-300 rounded-sm lg:rounded-md absolute z-10"
                initial={{ rotateY: 0 }}
                animate={{
                  rotateY:
                    selected.includes(index) || matched.includes(index)
                      ? 180
                      : 0,
                }}
                transition={{ duration: 0.5 }}
                style={{ backfaceVisibility: "hidden" }}
              />
            )}

            {/* Front of the card (image) */}
            {(selected.includes(index) || matched.includes(index)) && (
              <motion.div
                className="w-full h-full absolute"
                initial={{ rotateY: -180 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 0.5 }}
                style={{ backfaceVisibility: "hidden" }}
              >
                <Image
                  src={images[index]}
                  alt={`Imagen ${index + 1}`}
                  fill
                  className="rounded-sm lg:rounded-md object-cover"
                />
              </motion.div>
            )}

            {/* Incorrect animation */}
            {incorrect.includes(index) && (
              <motion.div
                className="absolute inset-0"
                animate={{ scale: [1, 1.1, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-full h-full bg-red-500 rounded-sm lg:rounded-md"></div>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <div key={i} className="w-[14vh] h-[14vh] lg:w-32 lg:h-32" />
        ),
      )}
    </div>
  );
}

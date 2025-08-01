"use client";

import { motion, useAnimation } from "framer-motion";
import type { Variants } from "framer-motion";
import React from "react";

interface AlbumProps extends React.SVGAttributes<SVGSVGElement> {
  width?: number;
  height?: number;
  strokeWidth?: number;
  stroke?: string;
}

const bookmarkVariants: Variants = {
  normal: {
    scaleY: 1,
    originY: 0,
  },
  animate: {
    scaleY: 1.2, // only one final value
    originY: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 10,
      duration: 0.5, // optional
    },
  },
};


const Album = ({
  width = 28,
  height = 28,
  strokeWidth = 2,
  stroke = "#ffffff",
  ...props
}: AlbumProps) => {
  const controls = useAnimation();

  return (
    <div
      className="cursor-pointer p-2 flex items-center justify-center select-none"
      onMouseEnter={() => controls.start("animate")}
      onMouseLeave={() => controls.start("normal")}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 24 24"
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <motion.path
          d="M11 3 L11 11 L14 8 L17 11 L17 3"
          variants={bookmarkVariants}
          animate={controls}
          initial="normal"
        />
      </svg>
    </div>
  );
};

export { Album };

"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroImage({
  src,
  alt,
  width = 400,
  height = 600,
  className,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -8, scale: 1.04, rotate: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      tabIndex={0}
      aria-label="Product image preview"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="rounded-lg object-contain"
      />
    </motion.div>
  );
}

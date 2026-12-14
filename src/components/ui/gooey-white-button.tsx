"use client";

import { cn } from "@/lib/utils";
import { m, Variants } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

const circleVariants: Variants = {
  initial: { x: 0 },
  hover: { x: 5 },
};

interface GooeyWhiteButtonProps {
  text?: string;
  className?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  width?: number;
  height?: number;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  centerText?: boolean;
}

const GooeyWhiteButton = ({
  text,
  className,
  icon,
  onClick,
  width: initialWidth,
  height = 52,
  type = "button",
  disabled = false,
  isLoading = false,
  loadingText,
  centerText = false,
}: GooeyWhiteButtonProps) => {
  const containerRef = useRef<HTMLButtonElement>(null);

  const [width, setWidth] = useState(initialWidth || 236);
  const [isReady, setIsReady] = useState(false); // 👈 новий state

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect) {
          setWidth(entry.contentRect.width);
          setIsReady(true); // 👈 показуємо тільки після вимірювання
        }
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);


  const gap = 4;
  // Square-cornered body; the square "knob" on the right moves on hover.
  const pathData = `M0 0 H${width - height - gap} V${height} H0 Z`;

  return (
    <m.button
      ref={containerRef}
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      initial="initial"
      whileHover={disabled || isLoading ? "initial" : "hover"}
      className={cn(
        "group relative flex w-full items-center overflow-visible bg-transparent will-change-transform transition-all",
        !disabled && !isLoading && "cursor-pointer active:scale-95",
        (disabled || isLoading) &&
          "cursor-not-allowed opacity-50 grayscale-[0.5]",
        "transition-opacity duration-700",
        isReady ? "opacity-100" : "opacity-0",
        className,
      )}
      style={{ width: initialWidth, height }}
    >
      {/* SVG фон */}
      <svg
        className="pointer-events-none absolute inset-0 z-0"
        width={width}
        height={height}
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="silver-btn" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#d9dadc" />
            <stop offset="100%" stopColor="#a7a9ad" />
          </linearGradient>
          <filter
            id="goo-filter-white"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -12"
            />
          </filter>
        </defs>

        <g filter="url(#goo-filter-white)">
          <path d={pathData} fill="url(#silver-btn)" />
          <m.rect
            x={width - height}
            y={0}
            width={height}
            height={height}
            fill="url(#silver-btn)"
            variants={circleVariants}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          />
        </g>
      </svg>

      {/* Контент */}
      <div className="relative z-10 flex h-full w-full items-center">
        <span
          className={cn(
            "flex flex-1 items-center leading-none",
            centerText ? "justify-center" : "pl-6",
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {loadingText || text}
            </>
          ) : (
            text
          )}
        </span>

        <div
          style={{ width: height }}
          className="flex shrink-0 items-center justify-center text-black"
        >
          {icon || (
            <m.svg
              width="21"
              height="19"
              viewBox="0 0 21 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              variants={circleVariants}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <path
                d="M0.267909 16.9106C-0.0493966 17.1768 -0.0907846 17.6499 0.175467 17.9672C0.441718 18.2845 0.914785 18.3259 1.23209 18.0596L0.75 17.4851L0.267909 16.9106ZM20.7401 1.40374C20.7762 0.991106 20.4709 0.627332 20.0583 0.59123L13.334 0.0029296C12.9213 -0.0331722 12.5576 0.272071 12.5215 0.684708C12.4854 1.09735 12.7906 1.46112 13.2032 1.49722L19.1804 2.02016L18.6575 7.99732C18.6214 8.40996 18.9266 8.77373 19.3393 8.80984C19.7519 8.84594 20.1157 8.54069 20.1518 8.12806L20.7401 1.40374ZM0.75 17.4851L1.23209 18.0596L20.475 1.91291L19.9929 1.33838L19.5108 0.763843L0.267909 16.9106L0.75 17.4851Z"
                fill="currentColor"
              />
            </m.svg>
          )}
        </div>
      </div>
    </m.button>
  );
};

export default GooeyWhiteButton;

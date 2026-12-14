"use client";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { m, Variants } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";

const circleVariants: Variants = {
  initial: { x: 0 },
  hover: { x: 5 },
};

interface GooeyWhiteLinkProps {
  text?: string;
  children?: React.ReactNode;
  className?: string;
  href: string;
  linkType?: "internal" | "external";
  icon?: React.ReactNode;
  width?: number;
  height?: number;
  target?: string;
  centerText?: boolean;
  /** Shrink width to content (e.g. inline links in rich text). */
  fitContent?: boolean;
}

const MotionLink = m(Link);
const MotionAnchor = m.a;

const GooeyWhiteLink = ({
  text,
  children,
  className,
  href,
  linkType = "internal",
  width: initialWidth,
  height = 52,
  icon,
  target,
  centerText = false,
  fitContent = false,
}: GooeyWhiteLinkProps) => {
  const containerRef = useRef<HTMLAnchorElement>(null);
  const [width, setWidth] = useState(initialWidth || 236);

  const isExternal = linkType === "external";

  const externalProps = isExternal
    ? { target: "_blank", rel: "noopener noreferrer nofollow" }
    : {};

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect) {
          setWidth(entry.contentRect.width);
        }
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);


  const gap = 4;
  // Square-cornered body; the square "knob" on the right moves on hover.
  const pathData = `M0 0 H${width - height - gap} V${height} H0 Z`;
  const baseClassName = cn(
    "group relative inline-flex items-center overflow-visible bg-transparent transition-all will-change-transform active:scale-95 no-underline decoration-transparent text-inherit visited:text-inherit hover:text-inherit",
    className,
  );

  /** Inline width overrides Tailwind; only set when numeric width or fitContent — otherwise use className (e.g. w-full md:w-[313px]). */
  const anchorStyle: React.CSSProperties = {
    height,
    ...(fitContent
      ? { width: initialWidth ?? "auto" }
      : typeof initialWidth === "number"
        ? { width: initialWidth }
        : {}),
  };

  const content = (
    <>
      {/* SVG Background */}
      <svg
        className="pointer-events-none absolute inset-0 z-0"
        width={width}
        height={height}
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="silver-link" x1="0" y1="0" x2="0" y2="1">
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
          <path d={pathData} fill="url(#silver-link)" />
          <m.rect
            x={width - height}
            y={0}
            width={height}
            height={height}
            fill="url(#silver-link)"
            variants={circleVariants}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          />
        </g>
      </svg>

      {/* Content Layer — span, not div: valid inside <p> when link is inline in rich text */}
      <span className="relative z-10 flex h-full w-full min-w-0 flex-nowrap items-center pointer-events-none">
        <span
          className={cn(
            "flex flex-1 items-center whitespace-nowrap leading-none text-black",
            centerText ? "justify-center px-4 sm:px-8" : "pl-6",
          )}
        >
          {children ?? text}
        </span>
        <span
          style={{ width: height }}
          className="flex shrink-0 items-center justify-center self-stretch text-black"
        >
          {icon || (
            <m.svg
              width="21"
              height="19"
              viewBox="0 0 21 19"
              fill="none"
              variants={circleVariants}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <path
                d="M0.267909 16.9106C-0.0493966 17.1768 -0.0907846 17.6499 0.175467 17.9672C0.441718 18.2845 0.914785 18.3259 1.23209 18.0596L0.75 17.4851L0.267909 16.9106ZM20.7401 1.40374C20.7762 0.991106 20.4709 0.627332 20.0583 0.59123L13.334 0.0029296C12.9213 -0.0331722 12.5576 0.272071 12.5215 0.684708C12.4854 1.09735 12.7906 1.46112 13.2032 1.49722L19.1804 2.02016L18.6575 7.99732C18.6214 8.40996 18.9266 8.77373 19.3393 8.80984C19.7519 8.84594 20.1157 8.54069 20.1518 8.12806L20.7401 1.40374ZM0.75 17.4851L1.23209 18.0596L20.475 1.91291L19.9929 1.33838L19.5108 0.763843L0.267909 16.9106L0.75 17.4851Z"
                fill="currentColor"
              />
            </m.svg>
          )}
        </span>
      </span>
    </>
  );

  return isExternal ? (
    <MotionAnchor
      ref={containerRef}
      href={href}
      {...externalProps}
      {...(target && { target })}
      initial="initial"
      whileHover="hover"
      className={baseClassName}
      style={anchorStyle}
    >
      {content}
    </MotionAnchor>
  ) : (
    <MotionLink
      ref={containerRef}
      href={href}
      {...(target && { target })}
      initial="initial"
      whileHover="hover"
      className={baseClassName}
      style={anchorStyle}
    >
      {content}
    </MotionLink>
  );
};

export default GooeyWhiteLink;

import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface ContainerProps {
  children?: ReactNode;
  className?: string;
}

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div
      className={twMerge(
        `w-full max-w-none px-5 md:px-8 xl:px-[56px] 2xl:px-[80px] mx-auto`,
        className,
      )}
    >
      {children}
    </div>
  );
}

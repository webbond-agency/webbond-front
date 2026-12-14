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
        `xs:max-w-full sm:max-w-160 md:max-w-3xl lg:max-w-5xl xl:max-w-none px-5 lg:px-8 xl:px-[56px] 2xl:px-[80px] mx-auto`,
        className,
      )}
    >
      {children}
    </div>
  );
}

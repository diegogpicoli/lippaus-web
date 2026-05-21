import Image from "next/image";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  white?: boolean;
}

export function Logo({ className, white }: LogoProps) {
  return (
    <Image
      src="/logo.svg"
      alt="Lippaus"
      width={300}
      height={92}
      priority
      unoptimized
      className={cn("h-7 w-auto", white && "brightness-0 invert", className)}
    />
  );
}

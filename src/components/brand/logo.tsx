import Image from "next/image";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  white?: boolean;
}

export function Logo({ className, white }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.4em] text-2xl leading-none font-extrabold tracking-tight",
        white ? "text-white" : "text-foreground",
        className,
      )}
    >
      <Image
        src="/logo-symbol.png"
        alt=""
        width={782}
        height={910}
        priority
        unoptimized
        className={cn("h-[1.1em] w-auto", white && "brightness-0 invert")}
      />
      Lippaus
    </span>
  );
}

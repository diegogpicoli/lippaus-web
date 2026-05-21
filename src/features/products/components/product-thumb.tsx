import Image from "next/image";
import { Package } from "lucide-react";

import { cn } from "@/lib/utils";

export function ProductThumb({
  src,
  alt,
  className,
}: {
  src: string | null;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-md border bg-muted",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="64px"
          className="object-contain"
        />
      ) : (
        <Package className="size-1/3 text-muted-foreground/50" />
      )}
    </div>
  );
}

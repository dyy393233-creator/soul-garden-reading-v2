"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

type SafeImageProps = ImageAsset & {
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
};

export function SafeImage({
  src,
  alt,
  className,
  fill,
  width = 800,
  height = 600,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={cn(
          "flex min-h-40 w-full items-center justify-center bg-[var(--ceramic)] text-center text-sm text-[rgba(23,32,21,0.62)]",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        图片暂未添加
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={cn("object-cover", className)}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      onError={() => setHasError(true)}
    />
  );
}

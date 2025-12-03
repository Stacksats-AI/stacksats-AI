"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface SmartImageProps extends Omit<ImageProps, "priority"> {
  loadingStrategy?: "critical" | "important" | "lazy" | "decorative";

  imageType?: "photo" | "logo" | "icon" | "background";

  enableBlur?: boolean;

  customQuality?: number;
}

const SmartImage: React.FC<SmartImageProps> = ({
  loadingStrategy = "lazy",
  imageType = "photo",
  enableBlur = false,
  customQuality,
  className = "",
  alt,
  src,
  ...props
}) => {
  const getPrioritySettings = () => {
    switch (loadingStrategy) {
      case "critical":
        return {
          priority: true,
          loading: "eager" as const,
          fetchPriority: "high" as const,
        };
      case "important":
        return {
          priority: false,
          loading: "eager" as const,
          fetchPriority: "auto" as const,
        };
      case "lazy":
      case "decorative":
      default:
        return {
          priority: false,
          loading: "lazy" as const,
          fetchPriority: "auto" as const,
        };
    }
  };

  const getQuality = () => {
    if (customQuality) return customQuality;

    switch (imageType) {
      case "logo":
      case "icon":
        return 95;
      case "photo":
        return 85;
      case "background":
        return 75;
      default:
        return 85;
    }
  };

  const getBlurDataURL = () => {
    if (typeof src !== "string" || src.endsWith(".svg")) {
      return undefined;
    }

    if (!enableBlur) {
      return undefined;
    }

    return "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkrHB/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAhEQACAQIHAQAAAAAAAAAAAAABAgADBAUREiExUWHB/9oADAMBAAIRAxEAPwA//aQAAAAAAAAOv//Z";
  };

  const prioritySettings = getPrioritySettings();
  const quality = getQuality();
  const blurDataURL = getBlurDataURL();

  const placeholder = blurDataURL ? ("blur" as const) : ("empty" as const);

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      quality={quality}
      placeholder={placeholder}
      blurDataURL={blurDataURL}
      {...prioritySettings}
      {...props}
    />
  );
};

export default SmartImage;

export const useImageLoadingStrategy = (imageCount: number = 1) => {
  const [loadedCount, setLoadedCount] = useState(0);

  const handleImageLoad = () => {
    setLoadedCount((prev: number) => Math.min(prev + 1, imageCount));
  };

  const isAllLoaded = loadedCount === imageCount;
  const loadingProgress = imageCount > 0 ? (loadedCount / imageCount) * 100 : 0;

  return {
    handleImageLoad,
    isAllLoaded,
    loadingProgress,
    loadedCount,
  };
};

export type { SmartImageProps };

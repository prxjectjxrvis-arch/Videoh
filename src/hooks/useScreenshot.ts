"use client";

import { useCallback, useRef } from "react";
import type { ScreenshotOptions } from "@/types/video";

export function useScreenshot() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const capture = useCallback(
    (
      video: HTMLVideoElement | null,
      options: ScreenshotOptions = {}
    ): string | null => {
      if (!video) return null;

      // Create canvas if it doesn't exist
      if (!canvasRef.current) {
        canvasRef.current = document.createElement("canvas");
      }

      const canvas = canvasRef.current;
      const {
        width = video.videoWidth * 0.5,
        height = video.videoHeight * 0.5,
        format = "image/jpeg",
        quality = 0.8,
      } = options;

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      ctx.drawImage(video, 0, 0, width, height);
      return canvas.toDataURL(format, quality);
    },
    []
  );

  return { capture };
}

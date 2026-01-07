"use client";

import { useCallback, useState, type DragEvent, type ChangeEvent } from "react";
import { Upload, Film } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatFileSize } from "@/lib/formatters";
import type { VideoFile } from "@/types/video";

interface VideoUploaderProps {
  onVideoSelect: (video: VideoFile) => void;
}

const ACCEPTED_TYPES = ["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo"];

export function VideoUploader({ onVideoSelect }: VideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(
    (file: File) => {
      setError(null);

      if (!ACCEPTED_TYPES.includes(file.type)) {
        setError("Please upload a valid video file (MP4, WebM, MOV, or AVI)");
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      onVideoSelect({
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        objectUrl,
      });
    },
    [onVideoSelect]
  );

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        processFile(files[0]);
      }
    },
    [processFile]
  );

  const handleFileChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        processFile(files[0]);
      }
    },
    [processFile]
  );

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-200",
          "flex flex-col items-center justify-center gap-4 cursor-pointer",
          "hover:border-blue-500 hover:bg-blue-50/50",
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 bg-gray-50"
        )}
      >
        <input
          type="file"
          accept="video/*"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div
          className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center transition-colors",
            isDragging ? "bg-blue-100" : "bg-gray-100"
          )}
        >
          {isDragging ? (
            <Film className="w-8 h-8 text-blue-600" />
          ) : (
            <Upload className="w-8 h-8 text-gray-400" />
          )}
        </div>

        <div className="text-center">
          <p className="text-lg font-medium text-gray-700">
            {isDragging ? "Drop your video here" : "Drag & drop a video file"}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            or click to browse your files
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Supports MP4, WebM, MOV, and AVI
          </p>
        </div>
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-600 text-center">{error}</p>
      )}
    </div>
  );
}

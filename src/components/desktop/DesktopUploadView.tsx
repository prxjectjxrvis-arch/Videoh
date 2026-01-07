"use client";

import { useCallback, useState, type DragEvent, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { Upload, Film } from "lucide-react";
import { cn } from "@/lib/cn";
import type { VideoFile } from "@/types/video";

interface DesktopUploadViewProps {
  onVideoSelect: (video: VideoFile) => void;
}

const ACCEPTED_TYPES = ["video/mp4", "video/webm", "video/quicktime", "video/x-msvideo"];

export function DesktopUploadView({ onVideoSelect }: DesktopUploadViewProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(
    (file: File) => {
      setError(null);

      if (!ACCEPTED_TYPES.includes(file.type)) {
        setError("Please upload a valid video file");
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
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl px-8"
      >
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative rounded-3xl p-16 transition-all duration-300 cursor-pointer",
            "flex flex-col items-center justify-center gap-6",
            "border border-dashed",
            isDragging
              ? "border-white/40 bg-white/10"
              : "border-white/10 bg-white/5 hover:bg-white/[0.07] hover:border-white/20"
          )}
        >
          <input
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />

          <motion.div
            animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
            className={cn(
              "w-24 h-24 rounded-full flex items-center justify-center transition-colors",
              isDragging ? "bg-white/20" : "bg-white/10"
            )}
          >
            {isDragging ? (
              <Film className="w-10 h-10 text-white" />
            ) : (
              <Upload className="w-10 h-10 text-white/60" />
            )}
          </motion.div>

          <div className="text-center">
            <p className="text-xl font-medium text-white/90">
              {isDragging ? "Drop to upload" : "Upload a video"}
            </p>
            <p className="text-sm text-white/40 mt-2">
              Drag and drop or click to browse
            </p>
          </div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-sm text-red-400 text-center"
          >
            {error}
          </motion.p>
        )}

        <p className="text-xs text-white/20 text-center mt-8">
          Supports MP4, WebM, MOV, and AVI
        </p>
      </motion.div>
    </div>
  );
}

export interface VideoState {
  src: string | null;
  duration: number;
  currentTime: number;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  isLoaded: boolean;
}

export interface VideoFile {
  file: File;
  name: string;
  size: number;
  type: string;
  objectUrl: string;
}

export interface ScreenshotOptions {
  width?: number;
  height?: number;
  format?: "image/png" | "image/jpeg";
  quality?: number;
}

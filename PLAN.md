# UXFeedback - Video Annotation App

## Overview
A Next.js 15 app router application for uploading videos, adding timestamped feedback with screenshots, and exporting annotations to various formats including Linear issues.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 (glassmorphism effects)
- **State:** Zustand
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Project Structure
```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── GlassCard.tsx
│   │   └── Input.tsx
│   ├── video/
│   │   ├── VideoUploader.tsx
│   │   └── VideoPlayer.tsx
│   ├── feedback/
│   │   ├── FeedbackInput.tsx
│   │   ├── FeedbackCard.tsx
│   │   ├── FeedbackOverlay.tsx
│   │   └── FeedbackList.tsx
│   └── export/
│       └── ExportMenu.tsx
├── hooks/
│   └── useScreenshot.ts
├── stores/
│   └── feedbackStore.ts
├── lib/
│   ├── cn.ts
│   ├── formatters.ts
│   └── export.ts
└── types/
    ├── feedback.ts
    └── video.ts
```

## Core Features

### Video Upload
- Drag-and-drop or click to upload
- Supports MP4, WebM, MOV, AVI
- Client-side processing (no server upload)

### Video Player
- Custom controls (play/pause, seek, volume)
- Skip forward/back 10 seconds
- Fullscreen support
- Progress bar with feedback markers

### Feedback System
- **Auto-pause on input focus** - Video pauses when you start typing
- **Screenshot capture** - Frame is captured before pause
- **Timestamp recording** - Exact video time is saved
- **Glass UI notifications** - iOS-style cards during playback
- **3-second display window** - Cards appear when within 3s of timestamp

### Export Options
- Copy to clipboard (formatted text)
- Download as JSON
- Create Linear issue (placeholder)

## Key Technical Solutions

### Screenshot Capture (before pause)
```typescript
const handleInputFocus = () => {
  // Capture BEFORE pausing
  const screenshot = capture(videoRef.current);
  const timestamp = videoRef.current.currentTime;
  videoRef.current.pause();
  setPendingCapture({ screenshot, timestamp });
};
```

### Glassmorphism Card Styling
```css
bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl shadow-lg
```

### Feedback Display Window
```typescript
const DISPLAY_WINDOW = 3; // seconds
const visible = entries.filter(e =>
  Math.abs(currentTime - e.timestamp) <= DISPLAY_WINDOW
);
```

## Running the App

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Future Enhancements
- PDF export with screenshots
- Full Linear API integration
- Team/project selection for Linear
- Collaborative feedback sessions
- Video URL support (YouTube, Vimeo)

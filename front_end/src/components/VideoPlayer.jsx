import React, { useState } from 'react';
import { X, Volume2, Maximize, Play } from 'lucide-react';

const VideoPlayer = ({ video, onClose }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleFullscreen = () => {
    const videoElement = document.getElementById('course-video-player');
    if (!document.fullscreenElement) {
      videoElement?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition"
        >
          <X size={20} />
        </button>

        {/* Video Container */}
        <div className="aspect-video bg-black relative group">
          {/* Video Element */}
          <video
            id="course-video-player"
            src={video.videoUrl}
            className="w-full h-full"
            controls
            controlsList="nodownload"
            poster={video.thumbnail}
          />

          {/* Play Overlay (if needed) */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setIsPlaying(true)}
                className="h-24 w-24 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-red-600 hover:border-red-600 transition-all"
              >
                <Play size={48} className="ml-2" fill="white" />
              </button>
            </div>
          )}
        </div>

        {/* Video Info */}
        <div className="bg-gradient-to-b from-slate-900/50 to-black p-6 border-t border-white/10">
          <h3 className="text-xl font-bold text-white mb-2">{video.videoTitle}</h3>
          <p className="text-sm text-slate-300 mb-4 line-clamp-2">{video.description}</p>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="rounded-full bg-slate-800/50 px-3 py-1 border border-slate-700">
              {video.moduleName}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;

import { IconButton, Slider } from "@mui/material";
import { PlayArrow, Pause, FullscreenExit } from "@mui/icons-material";
import { useState, useEffect, useRef } from "react";

const CustomControl = ({ playerRef, playing, setPlaying, exitFullscreen }) => {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-hide controls after 3 seconds
  const startHideTimer = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setShowControls(false);
    }, 3000);
    
  };

  const resetControls = () => {
    setShowControls(true);
    startHideTimer();
  };

  // Update progress from ReactPlayer
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef?.current) {
        const current = playerRef.current.getCurrentTime();
        const total = playerRef.current.getDuration();
        setProgress((current / total) * 100 || 0);
        setDuration(total || 0);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [playerRef]);
  

  const togglePlayPause = () => {
    setPlaying(!playing);
    resetControls();
  };

  const handleSeek = (_: any, newValue: number | number[]) => {
    if (playerRef?.current) {
      const seekTime = ((newValue as number) / 100) * duration;
      playerRef.current.seekTo(seekTime, "seconds");
      setProgress(newValue as number);
    }
    resetControls();
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // Start hide timer when playing starts
  useEffect(() => {
    if (playing) {
      startHideTimer();
    } else {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      setShowControls(true);
    }
  }, [playing]);

  return (
    <div
      onClick={resetControls} // Clicking anywhere shows controls
      onMouseMove={resetControls}      // Show controls on mouse move
      onTouchStart={resetControls}     // Show controls on touch
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        cursor: "pointer",
      }}
    >
      {/* Controls Wrapper */}
      <div
        style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        width: "100%",
        background: "rgba(0, 0, 0, 0.6)",
        color: "#fff",
        padding: "8px",
        opacity: showControls ? 1 : 0,
        pointerEvents: showControls ? "auto" : "none",
        flexDirection: "column",
        gap: "6px",
        transition: "opacity 0.3s ease",
        }}
      >
        {/* Seek Bar */}
        <Slider
          value={progress}
          onChange={handleSeek}
          sx={{ color: "#fff", height: 4 }}
        />

        {/* Controls Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <IconButton onClick={togglePlayPause} sx={{ color: "#fff" }}>
              {playing ? <Pause /> : <PlayArrow />}
            </IconButton>
            <span style={{ fontSize: "14px" }}>
              {formatTime((progress / 100) * duration)} / {formatTime(duration)}
            </span>
          </div>

          <IconButton onClick={exitFullscreen} sx={{ color: "#fff" }}>
            <FullscreenExit />
          </IconButton>
        </div>
      </div>
    </div>
  );
};

export default CustomControl;

import React, { useEffect, useRef } from "react";
import {
  useVideoPicker,
  getMasterVideo,
} from "@twin-shared/lib/hooks/useVideoPicker";
import { TwinPlatform } from "@twin-shared";

export const VideoBackground = () => {
  const { video, setNextVideo, isMaster } = useVideoPicker(TwinPlatform.Web);
  const masterVideo = getMasterVideo(TwinPlatform.Web);
  const masterVideoRef = useRef<HTMLVideoElement>();
  const secondVideoRef = useRef<HTMLVideoElement>();

  useEffect(() => {
    let playAttempt = setInterval(() => {
      masterVideoRef.current
        .play()
        .then(() => {
          clearInterval(playAttempt);
        })
        .catch(() => {});
    }, 500);
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden">
      <video
        ref={masterVideoRef}
        key={`p-${masterVideo.id}`}
        autoPlay
        muted
        loop
        preload="auto"
        className="object-cover w-full h-screen"
        onEnded={() => setNextVideo()}
        style={{ display: isMaster ? "block" : "none" }}
      >
        <source src={`${masterVideo.path}`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <video
        ref={secondVideoRef}
        key={`s-${video.id}`}
        autoPlay
        muted
        preload="auto"
        className="object-cover w-full h-screen"
        onEnded={() => setNextVideo()}
        style={{ zIndex: !isMaster ? "block" : "none" }}
      >
        <source src={`${video.path}`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

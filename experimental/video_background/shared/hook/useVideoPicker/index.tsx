import React, { useState, useEffect } from "react";
import { TwinPlatform } from "../../../../shared/lib/enums";

// master video for mobile and web
import masterVideo_m from "../../../lib/assets/videos/1920_1080/master.mp4";
import masterVideo_w from "../../../lib/assets/videos/1920_1080/master.mp4";

// videos for mobile
import clip_1_m from "../../../lib/assets/videos/1080_1920/inject_1.mp4";
import clip_2_m from "../../../lib/assets/videos/1080_1920/inject_2.mp4";
import clip_3_m from "../../../lib/assets/videos/1080_1920/inject_3.mp4";
import clip_4_m from "../../../lib/assets/videos/1080_1920/inject_4.mp4";
import clip_5_m from "../../../lib/assets/videos/1080_1920/inject_5.mp4";
import clip_6_m from "../../../lib/assets/videos/1080_1920/inject_6.mp4";
import clip_7_m from "../../../lib/assets/videos/1080_1920/inject_7.mp4";

// videos for web
import clip_1_w from "../../../lib/assets/videos/1920_1080/inject_1.mp4";
import clip_2_w from "../../../lib/assets/videos/1920_1080/inject_2.mp4";
import clip_3_w from "../../../lib/assets/videos/1920_1080/inject_3.mp4";
import clip_4_w from "../../../lib/assets/videos/1920_1080/inject_4.mp4";
import clip_5_w from "../../../lib/assets/videos/1920_1080/inject_5.mp4";
import clip_6_w from "../../../lib/assets/videos/1920_1080/inject_6.mp4";
import clip_7_w from "../../../lib/assets/videos/1920_1080/inject_7.mp4";

interface IVideo {
  id: number;
  path: string;
  repeat: boolean;
  muted: boolean;
}

const _getRandom = () => Math.floor(Math.random() * 4) + 3;

const MASTER_VIDEO_MOBILE: IVideo = {
  id: 0,
  path: masterVideo_m,
  repeat: true,
  muted: true,
};

const MASTER_VIDEO_WEB: IVideo = {
  id: 0,
  path: masterVideo_w,
  repeat: true,
  muted: true,
};

const LIST_OF_VIDEOS_MOBILE: Array<IVideo> = [
  { id: 1, path: clip_1_m, repeat: true, muted: true },
  { id: 2, path: clip_2_m, repeat: true, muted: true },
  { id: 3, path: clip_3_m, repeat: true, muted: true },
  { id: 4, path: clip_4_m, repeat: true, muted: true },
  { id: 5, path: clip_5_m, repeat: true, muted: true },
  { id: 6, path: clip_6_m, repeat: true, muted: true },
  { id: 7, path: clip_7_m, repeat: true, muted: true },
];

const LIST_OF_VIDEOS_WEB: Array<IVideo> = [
  { id: 1, path: clip_1_w, repeat: true, muted: true },
  { id: 2, path: clip_2_w, repeat: true, muted: true },
  { id: 3, path: clip_3_w, repeat: true, muted: true },
  { id: 4, path: clip_4_w, repeat: true, muted: true },
  { id: 5, path: clip_5_w, repeat: true, muted: true },
  { id: 6, path: clip_6_w, repeat: true, muted: true },
  { id: 7, path: clip_7_w, repeat: true, muted: true },
];

export const getMasterVideo = (platform: TwinPlatform) => {
  return platform === TwinPlatform.Web ? MASTER_VIDEO_WEB : MASTER_VIDEO_MOBILE;
};

export const getListOfVideos = (platform: TwinPlatform) => {
  return platform === TwinPlatform.Web
    ? LIST_OF_VIDEOS_WEB
    : LIST_OF_VIDEOS_MOBILE;
};

export const useVideoPicker = (platform: TwinPlatform) => {
  const [loopCount, setLoopCount] = useState<number>(0);
  const [nextLoop, setNextLoop] = useState<number | undefined>();
  const [isMaster, setIsMaster] = useState<boolean>(true);
  const [video, setVideo] = useState<IVideo>(
    platform === TwinPlatform.Web ? MASTER_VIDEO_WEB : MASTER_VIDEO_MOBILE
  );

  useEffect(() => {
    const clip_index = _getRandom();
    setNextLoop(clip_index);
  }, []);

  const setNextVideo = () => {
    if (isMaster) {
      if (loopCount === nextLoop - 1) {
        setIsMaster(false);
        setLoopCount(0);
        setVideo(
          platform === TwinPlatform.Web
            ? LIST_OF_VIDEOS_WEB[
                Math.floor(Math.random() * LIST_OF_VIDEOS_WEB.length)
              ]
            : LIST_OF_VIDEOS_MOBILE[
                Math.floor(Math.random() * LIST_OF_VIDEOS_MOBILE.length)
              ]
        );
      } else {
        let clip_index = _getRandom();
        setLoopCount(clip_index + 1);
      }
    } else {
      setIsMaster(true);
      setVideo(
        platform === TwinPlatform.Web ? MASTER_VIDEO_WEB : MASTER_VIDEO_MOBILE
      );
    }
  };

  return { video, setNextVideo, isMaster };
};

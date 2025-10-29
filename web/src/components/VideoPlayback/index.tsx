import { useEffect, useRef, useState, } from "react";
import ReactPlayer from "react-player";
import { useDispatch } from "react-redux";
import { setActiveVideoId } from "../../features/message/messageSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import "./styles.css";
import CustomControl from "./CustomControl";

export const VideoPlayback = ({ component }: { component: any }) => {
  const { isRecordingActive } = useSelector((state: RootState) => state.message);
  const textChat = useSelector((state: RootState) => state.chat.textChat);
  const { activeVideoId } = useSelector((state: RootState) => state.message);
  const [playing, setPlaying] = useState(false);
  const [autoFullScreen, setAutoFullScren] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
   const playerRef = useRef(null);
  const containerRef = useRef(null);
  const fullscreenPromiseRef = useRef<Promise<void> | null>(null);
  const dispatch = useDispatch(); 
  const seekResetTimeout = useRef<NodeJS.Timeout | null>(null);
  const seekTriggeredRef = useRef(false);
  const [lastTime, setLastTime] = useState(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    if (isRecordingActive || (textChat && textChat.length > 0)) {
      setPlaying(false);
    }
  }, [isRecordingActive, textChat]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFullscreen = !!document.fullscreenElement;
      if (!isFullscreen) {
        // Fullscreen just exited (auto-exit or ESC)
        setAutoFullScren(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (seekResetTimeout.current) {
        clearTimeout(seekResetTimeout.current);
        seekResetTimeout.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if(component){
    if (activeVideoId !== component.comp_id) {
      setPlaying(false);
         }  
    }
  }, [activeVideoId, component]);

  let url = component.video_url;
  url = url.replace(
    'https://www.dropbox.com',
    'https://dl.dropboxusercontent.com',
  );
  url = url.replace(
    'dl=0',
    'raw=1',
  );
  url = url.replace(
    'dl=1',
    'raw=1',
  );

  const enterFullscreen = async (element: any = document.documentElement) => {
    if (!element) return;
    try {
      const doc: any = document;
      const alreadyFullscreen = doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement || doc.msFullscreenElement;
      if (alreadyFullscreen === element) {
        setAutoFullScren(true); 
        setTimeout(() => {
          setPlaying(true);
        }, 300);
        return;
      }
      setAutoFullScren(true);
      const requestResult = element.requestFullscreen?.() ?? element.webkitRequestFullscreen?.() ?? element.mozRequestFullScreen?.() ?? element.msRequestFullscreen?.();
      if (requestResult && typeof requestResult.then === 'function') {
        fullscreenPromiseRef.current = requestResult;
        await requestResult;
      }
    } catch (err) {
      const doc: any = document;
       setAutoFullScren(true);
    } finally {
      fullscreenPromiseRef.current = null;
       setTimeout(() => {
          setPlaying(true);
      }, 300);
    }
  };

  const exitFullscreen = async () => {
    const doc: any = document;
    const isFullscreen = doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement || doc.msFullscreenElement;
    if (!isFullscreen) {
       setAutoFullScren(false);
      return;
    }

    const performExit = async () => {
      try {
        if (doc.exitFullscreen) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          doc.webkitExitFullscreen();
        } else if (doc.mozCancelFullScreen) {
          doc.mozCancelFullScreen();
        } else if (doc.msExitFullscreen) {
          doc.msExitFullscreen();
        }
      } catch (_err) {
       } finally {
         setAutoFullScren(false);
      }
    };

    if (fullscreenPromiseRef.current) {
      try {
        await fullscreenPromiseRef.current;
      } catch (_) {
        // Ignore; we'll attempt exit regardless
      } finally {
        fullscreenPromiseRef.current = null;
      }
    } 
    await performExit();
  };
 

const renderCustomControls = () => {
  return (
    <CustomControl
      playerRef={playerRef}
      playing={playing}
      setPlaying={setPlaying}
      exitFullscreen={exitFullscreen}
    />
  );
};

 const seekHandler = (value) => {
     seekTriggeredRef.current = true;
 
    if (seekResetTimeout.current) clearTimeout(seekResetTimeout.current);
    seekResetTimeout.current = setTimeout(() => {
      seekTriggeredRef.current = false;
      seekResetTimeout.current = null;
    }, 500);
  };

  return (<div className="z-[999]">
    <div
      ref={containerRef} 
      style={autoFullScreen ? {
        position: 'fixed',
        inset: 0,
        background: 'black',
       } : {}}
    >
      {url &&
        <div 
        className="react-player-wrapper"
         style={autoFullScreen ? {
              height:"100dvh",
              justifyContent: "center",
              alignItems: "center",
              display: "flex",
             }:{}}
        >
        <ReactPlayer
          ref={playerRef}
          url={url}
          playing={playing}
          width="100%"
          height="100%" 
          config={{
          youtube: {
            playerVars: {
              controls: autoFullScreen ? 0 : 1,  
              modestbranding: 1,
              rel: 0,
              showinfo: 0,
            },
          },
        }}
          className={
              autoFullScreen
                ? "fullscreen-video"
                : url.includes("youtu") || url.includes("youtube")
                  ? "react-player-yt"
                  : "default-video"
          }
            style={{ filter: "invert(0)", minHeight:'100px' }}  
            controls={autoFullScreen ? false : true}   
            onSeeking={seekHandler}
            onSeeked={seekHandler}  
            onProgress={(state)=>{
              const current = state.playedSeconds;
              const prev = lastTimeRef.current;

               if (Math.abs(current - prev) > 2) { // tweak threshold
                seekTriggeredRef.current = true;
              } 
              lastTimeRef.current = current;
            }}
            onPlay={() => {  

              dispatch(setActiveVideoId(component.comp_id));
              const currentTime = playerRef.current.getCurrentTime();
              const diff = Math.abs(currentTime - lastTimeRef.current);

              if (seekTriggeredRef.current || diff > 2) {
                 seekTriggeredRef.current = false;
              } else {
                dispatch(setActiveVideoId(component.comp_id));
                setTimeout(() => setPlaying(true), 100);
                // auto fullscreen logic
                if (component?.on_play_enter_full_screen && containerRef.current && !autoFullScreen && !document.fullscreenElement) {
                  enterFullscreen(containerRef.current);
                }
              }
            }}
            onPause={() => {
              setPlaying(false); 
              if (!autoFullScreen) {
                dispatch(setActiveVideoId(undefined));
              }
            }}
            onError={(err) => {
              setErrorMessage(err)
            }}
            onEnded={() => {
              setPlaying(false);
              seekTriggeredRef.current=false;  
              if ((component?.on_stop_exit_full_screen ?? true)) { 
                if(autoFullScreen || document.fullscreenElement){
                      exitFullscreen();
                      dispatch(setActiveVideoId(undefined));
                }
              }
            }}
          />
           {autoFullScreen && ( 
            renderCustomControls()
          )} 
        </div>
      }
    </div>
  </div>
  );
};

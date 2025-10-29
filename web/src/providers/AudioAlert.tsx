import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { getOS, OS } from "@twin-shared";

interface AudioStreamChunk {
 msg: string;
 stream_id: string;
 chunk_id:number, 
 is_last:Boolean,
 sample_rate:number;
}

interface AudioAlertProps {
 audioStreamChunk?: AudioStreamChunk | null;
 socketConnected?: Boolean;
}

const AudioAlert = forwardRef((props: AudioAlertProps, ref) => {
  const streamSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const { isRecordingActive } = useSelector((state: RootState) => state.message);
  const textChat = useSelector((state: RootState) => state.chat.textChat);
  const [currentSource, setCurrentSource] = useState<AudioBufferSourceNode | null>(null);
  
 // --- Streaming audio (StreamVoiceAck) refs ---
 const MIN_BUFFER_CHUNKS = 20;
 const streamAudioContextRef = useRef<AudioContext | null>(null);
 const audioQueueRef = useRef<AudioBuffer[]>([]);
 const playbackTimeRef = useRef<number>(0);
 const currentStreamIdRef = useRef<string | null>(null);
 const isPlayingRef = useRef<boolean>(false);
 const lastChunkReceivedRef = useRef<boolean>(false);
 const [streamingPermission, setStreamingPermission] = useState< 'accepted' | 'cancelled' | 'unset' >('unset');
 const shouldTryLaterRef = useRef(false);
 const [streamRecived,setStreamRecived] = useState(false);
 const scheduledTimeoutRef = useRef<NodeJS.Timeout | null>(null);
 const currentStreamChunkCountRef = useRef<number>(0);
 

 useEffect(() => { 
   resetStream();
   stopPlayback();
   clearBuffer();
   currentStreamIdRef.current = undefined;
   lastChunkReceivedRef.current = false;
   isPlayingRef.current = false;
   currentStreamChunkCountRef.current = 0;
 }, []);

 useEffect(() => {
  if (props.audioStreamChunk && !streamAudioContextRef.current) {
    streamAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
}, [props.audioStreamChunk]);
 

  useEffect(() => {
    if (isRecordingActive || (textChat && textChat.length > 0)) {
      if (currentSource) {
        currentSource.stop(); // Stop the current source
        currentSource.disconnect();
        setCurrentSource(null); // Clear the current source
      }
       resetStream();
    }
  }, [isRecordingActive, currentSource, textChat]);
 
  const resetStream = () => {
    streamSourcesRef.current.forEach(source => {
      try {
        source.stop();
        source.disconnect();
      } catch (err) { }
    });
    streamSourcesRef.current = [];
    if (streamAudioContextRef.current && streamAudioContextRef.current.state === 'running') {
      try {
        streamAudioContextRef.current.suspend();
      } catch (e) { }
    }
    audioQueueRef.current = [];
    playbackTimeRef.current = 0;
    currentStreamIdRef.current = null;
    lastChunkReceivedRef.current = false;
    isPlayingRef.current = false;
    shouldTryLaterRef.current = false;
    currentStreamChunkCountRef.current = 0;
    if (scheduledTimeoutRef.current) {
      clearTimeout(scheduledTimeoutRef.current);
      scheduledTimeoutRef.current = null;
    }
  }; 


 // --- Streaming audio (StreamVoiceAck) logic ---
 // Helper: schedule next chunk for streaming
 const scheduleNextChunk = () => {  
    const audioContext = streamAudioContextRef.current;
    if (!audioContext || audioQueueRef.current.length === 0) {
      isPlayingRef.current = false;
      playbackTimeRef.current = 0;
      currentStreamIdRef.current = null; // Ensure stream ID is cleared if all chunks played
      return;
    }

     if (!isPlayingRef.current) {
         isPlayingRef.current = true;
    }

    const audioBuffer = audioQueueRef.current.shift()!;
    if (!audioBuffer) {
       isPlayingRef.current = false; // Ensure playback state is false if buffer is unexpectedly null
      return;
    }

     const source = audioContext.createBufferSource();
    streamSourcesRef.current.push(source);
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);

    // Ensure playbackTimeRef is ahead of current time for seamless playback
    if (playbackTimeRef.current < audioContext.currentTime) {
      playbackTimeRef.current = audioContext.currentTime;
    }

    source.start(playbackTimeRef.current);
     playbackTimeRef.current += audioBuffer.duration;

    // Calculate delay for next chunk scheduling
    const delay = (playbackTimeRef.current - audioContext.currentTime - 0.05) * 1000; // 50ms buffer

    source.onended = () => {
       if (audioQueueRef.current.length === 0 && lastChunkReceivedRef.current) { // Check lastChunkReceived
        isPlayingRef.current = false;
         playbackTimeRef.current = 0;
        currentStreamIdRef.current = null; // All chunks played for this stream
      } else if (audioQueueRef.current.length > 0) {
         scheduleNextChunk();
      } else {}
    };

    // Schedule the next chunk if there are more
    if (audioQueueRef.current.length > 0) {
      if (scheduledTimeoutRef.current) {
        clearTimeout(scheduledTimeoutRef.current);
      }
      scheduledTimeoutRef.current = setTimeout(scheduleNextChunk, Math.max(0, delay));
    }
 };

  
 // Streaming: handle new audioStreamChunk
 useEffect(() => {
    if (!streamAudioContextRef.current) {
     streamAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
   }
   const audioContext = streamAudioContextRef.current;
   if (!props.audioStreamChunk) return;
   // If new stream, reset state
   if (props.audioStreamChunk.stream_id !== currentStreamIdRef?.current) {
      if (currentSource) {
        currentSource.stop(); // Stop the current source
        currentSource.disconnect(); 
        setCurrentSource(null); // Clear the current source
      }
       resetStream()

    }
   // Ensure context is running
   if (audioContext && audioContext.state === 'suspended') {
     audioContext.resume().catch(() => {});
   }
   // Decode and queue chunk
   const audioBytes = Uint8Array.from(atob(props.audioStreamChunk.msg), c => c.charCodeAt(0)).buffer;
   audioContext.decodeAudioData(audioBytes).then(audioBuffer => {
     audioQueueRef?.current?.push(audioBuffer);
     currentStreamChunkCountRef.current += 1;
     if (props.audioStreamChunk.is_last) {
       lastChunkReceivedRef.current = true;
     }
     if (!isPlayingRef.current) {
       scheduleNextChunk();
     }
   }).catch((err) => {
     console.error('Error decoding audio data:', err);
   });
   // Cleanup on unmount
   return () => {
     // Optionally stop playback if needed
   };
 }, [props.audioStreamChunk]);

  
 function stopPlayback() {
   if (streamAudioContextRef.current) {
     try {
       streamAudioContextRef.current?.suspend();
     } catch (e) {}
   }
   isPlayingRef.current = false;
   playbackTimeRef.current = 0;
 }


 // Clear the audio buffer
 function clearBuffer() {
   audioQueueRef.current = [];
 }


 // Get or create the streaming AudioContext
 function getOrCreateAudioContext() {
   if (!streamAudioContextRef.current) {
     streamAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
   }
   return streamAudioContextRef.current;
 }

  
 // Helper to check if we can play streaming audio
 function canPlayStreaming(audioContext: AudioContext) {
   return streamingPermission === 'accepted' || audioContext.state === 'running';
 }


 // Place tryStartPlayback INSIDE the component so it can access all refs
 function tryStartPlayback(audioContext: AudioContext) {  
   // Ensure AudioContext is running if permission is granted
   if (streamingPermission === 'accepted' && audioContext.state === 'suspended') {
      audioContext.resume().then(() => {
       setTimeout(() => tryStartPlayback(audioContext), 1000);
     }).catch(error => {
      });
     return;
   }

   if (
     !isPlayingRef.current &&
     canPlayStreaming(audioContext) &&
     (audioQueueRef.current.length >= MIN_BUFFER_CHUNKS || lastChunkReceivedRef.current)
   ) {
      scheduleNextChunk();
     
   } else {
     shouldTryLaterRef.current = true; // try later
     let reason = '';
     if (isPlayingRef.current) {
       reason = 'already playing';
     } else if (!canPlayStreaming(audioContext)) {
       reason = 'cannot play';
     } else if (audioQueueRef.current.length < MIN_BUFFER_CHUNKS && !lastChunkReceivedRef.current) {
       reason = `buffer not ready (${audioQueueRef.current.length}/${MIN_BUFFER_CHUNKS})`;
     } else {
       reason = 'unknown';
     }
    //  console.log('error',reason);
    }
 }


 // --- Expose imperative methods ---
 useImperativeHandle(ref, () => ({
   pushAudioChunk: (message:AudioStreamChunk) => {
    const msg=message?.msg;
    const stream_id=message?.stream_id;
    setStreamRecived(true);
 
     let audioContext = getOrCreateAudioContext();
     if (stream_id !== currentStreamIdRef.current) {
          resetStream();
          stopPlayback();
          clearBuffer();
          currentStreamIdRef.current = stream_id;
          lastChunkReceivedRef.current = false;
          isPlayingRef.current = false;
          currentStreamChunkCountRef.current = 0; // Reset chunk count for new stream
      }

     if (audioContext.state !== 'running') {
        audioContext.resume().then(() => {
          }).catch(err => {
        });
    }

     audioContext.resume().then(() => {
       if (audioContext.state === 'running') {
           tryStartPlayback(audioContext);
       }  
     }).catch(err => {
       });
    let pcmBytes: ArrayBuffer; 
    pcmBytes = Uint8Array.from(atob(msg), c => c.charCodeAt(0)).buffer; 
    // Convert PCM to AudioBuffer
    const audioBuffer = pcm16ToAudioBuffer(audioContext, pcmBytes, message.sample_rate || 24000 );
    audioQueueRef.current?.push(audioBuffer);
    currentStreamChunkCountRef.current += 1;
    if (message.is_last) {
      lastChunkReceivedRef.current = true;
    }

    // Only start playback if enough chunks or last chunk received
    if (
      (currentStreamChunkCountRef.current >= MIN_BUFFER_CHUNKS) ||
      lastChunkReceivedRef.current
    ) {
      tryStartPlayback(audioContext);
    }
 
   },
   resetStream,
   debugReset: () => {
      isPlayingRef.current = false;
    }

 }));

    
const isAccepted = streamingPermission === 'accepted' || streamingPermission === 'cancelled' ; 

 if (!isAccepted && (getOS() === OS.IOS 
 || getOS() === OS.MacOS
) && props.socketConnected &&  streamRecived) {
 
   return (
     <div
       className="text-left"
       style={{
         backgroundColor: 'rgba(0,0,0,0.2)',
         position: 'absolute',
         width: '100%',
         left: 0,
         right: 0,
         top: 0,
         bottom: 0,
          display: isAccepted  ? 'none' : 'flex',
          padding: '15px',
         overflow: 'hidden'
       }}>
       <div
         style={{
           backgroundColor: 'white',
           display: 'flex',
           flexDirection: 'column',
           width: 'fit-content',
           padding: 20,
           borderRadius: 8,
           margin: 'auto',
           boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
         }}
       >
         <h3 className="font-semibold text-lg">Enable Auto Play for Audio</h3>
         <p className="mb-3">
           Allow incoming stream messages to play automatically as audio for a hands-free experience.
         </p>
         <div style={{ display: 'flex', flexDirection: 'row' }}>
           <button
             className="my-1 mr-2 px-4 py-2 font-medium text-center inline-flex items-center text-white rounded-md border border-blue-600 bg-blue-600 hover:bg-blue-700 transition focus:ring-4 focus:outline-none focus:ring-gray-300"
             onClick={async () => { 
                try {
                  await streamAudioContextRef.current.resume();
                } catch (error) {}
                setStreamingPermission('accepted');
                tryStartPlayback(streamAudioContextRef.current);
              }}
           >
             Enable
           </button>
           <button
             className="my-1 mr-2 px-4 py-2 font-medium text-center inline-flex items-center text-white rounded-md border border-slate-600 bg-slate-600 hover:bg-gray-700 transition focus:ring-4 focus:outline-none focus:ring-gray-300"
             onClick={() => {
               setStreamingPermission('cancelled');
             }}
           >
             Not Now
           </button>
         </div>
       </div>
     </div>
   );
 } 
 return null; 
});

export default AudioAlert;

function pcm16ToAudioBuffer(audioContext: AudioContext, pcmBytes: ArrayBuffer, sampleRate = 16000) {
  const int16 = new Int16Array(pcmBytes);
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768; // normalize to [-1, 1]
  }
  const audioBuffer = audioContext.createBuffer(1, float32.length, sampleRate);
  audioBuffer.getChannelData(0).set(float32);
  return audioBuffer;
}
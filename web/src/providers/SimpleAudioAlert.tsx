import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { getOS, OS } from "@twin-shared";
 

interface SimpleAudioAlertProps {
  audioSrc: string;
}

const SimpleAudioAlert: React.FC<SimpleAudioAlertProps> = ({ audioSrc }) => {
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const { isRecordingActive } = useSelector((state: RootState) => state.message);
  const textChat = useSelector((state: RootState) => state.chat.textChat);
  const [permission, setPermission] = useState<null | 'accepted' | 'cancelled'>(null);
  const [currentSource, setCurrentSource] = useState<AudioBufferSourceNode | null>(null);


  useEffect(() => {
    const context = new (window.AudioContext || (window as any).webkitAudioContext)();
    setAudioContext(context);
  }, []); 
  
  const handleUserInteraction = async() => {
    try {
      if (!audioContext) {
        console.error("AudioContext is not initialized.");
        return;
      }

      setPermission("accepted");
      const response = await fetch(audioSrc); // Fetch the base64 audio data
      if (!response.ok) {
        throw new Error(`Failed to fetch audio: ${response.statusText}`);
      }
      const arrayBuffer = await response.arrayBuffer();

      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer).catch((err) => {
        console.warn("Unable to decode audio data. Ensure the audio format is supported.");
        return;
       });

      // Play the audio
      const source = audioContext!.createBufferSource();
      if (audioBuffer) {
        source.buffer = audioBuffer;
      } else {
        console.warn("AudioBuffer is null or undefined.");
        return;
      }
      source.connect(audioContext!.destination);
      source.start(0);
      setCurrentSource(source); // Store the current source

    } catch (err) {
      console.error("Error playing audio:", err);
    }
  };

  useEffect(() => {
    if (isRecordingActive || (textChat && textChat.length > 0)) {
      if (currentSource) {
        currentSource.stop(); // Stop the current source
        setCurrentSource(null); // Clear the current source
      }
    }
  }, [isRecordingActive, currentSource, textChat]);

  useEffect(() => {
    if (!(getOS() === OS.IOS
      || getOS() === OS.MacOS
    ) && audioContext) {
      handleUserInteraction();
    }
  }, [audioContext]);

  useEffect(() => {
    const playNewAudio = async () => {
         if (audioSrc && permission === 'accepted') { 
        // Stop the current source if it exists
        if (currentSource) {
          currentSource.stop(); // Stop the current source
          setCurrentSource(null); // Clear the current source
        } 
        try {
          const response = await fetch(audioSrc); // Fetch the new audio data
          const arrayBuffer = await response.arrayBuffer();
          const audioBuffer = await audioContext!.decodeAudioData(arrayBuffer); 
          const source = audioContext!.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(audioContext!.destination);
          source.start(0);
          setCurrentSource(source); // Store the new source
        } catch (err) {
          console.error("Error playing audio:", err);
        }
      }
    }; 
    playNewAudio(); // Call the function to play the new audio
  }, [audioSrc]);

  if(permission){
    return;
  }
  return (audioSrc &&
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
        display: permission ? 'none' : 'flex',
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
        <p className="mb-3">Allow incoming messages to play automatically as audio for a hands-free experience. </p>
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <button
            className="my-1 mr-2 px-4 py-2 font-medium text-center inline-flex items-center text-white rounded-md border border-blue-600 bg-blue-600 hover:bg-blue-700 transition focus:ring-4 focus:outline-none focus:ring-gray-300"
            onClick={() => {
              handleUserInteraction()
            }}
          >
            Enable
          </button>

          <button
            className="my-1 mr-2 px-4 py-2 font-medium text-center inline-flex items-center text-white rounded-md border border-slate-600 bg-slate-600 hover:bg-gray-700 transition focus:ring-4 focus:outline-none focus:ring-gray-300"
            onClick={() => {
              setPermission('cancelled');
            }}
          >
            Not Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SimpleAudioAlert;
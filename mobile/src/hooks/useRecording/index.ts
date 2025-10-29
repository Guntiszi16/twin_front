import {useEffect, useRef} from 'react';
import {Platform} from 'react-native';
import {useSocketContext} from '../../providers';
import {AndroidRecorder, IosRecorder} from '../../services';
import {IRecorder} from '@twin-shared';

let recorder: IRecorder | null = null;

export const useRecording = (msgLabel: string) => {
  const {sendVoice, sendVoiceEnd} = useSocketContext();
  const recorderRef = useRef<any>();
  useEffect(() => {
    (async () => {
      if (Platform.OS === 'ios') {
        recorderRef.current = new IosRecorder(1, () => {});
        // Starting an iOS recorder for the first time is a bit slow,
        // so we do it here to avoid the delay when the user starts recording.
        await recorderRef.current.start();
        await recorderRef.current.stop();
      }
    })();

    return () => {
      if (recorderRef.current) {
        recorderRef.current.stop();
      }
    };
  }, []);

  const audioStart = async (voiceDuration: number) => {
    const onChunk = (buffer: Buffer, seqNo: number) => {
      console.log(
        `Sending voice chunk ${seqNo} to server. Buffer length: ${buffer.length}.`,
      );

      sendVoice(buffer, seqNo);
    };

    if (Platform.OS === 'android') {
      recorderRef.current = new AndroidRecorder(voiceDuration, onChunk);
    } else if (Platform.OS === 'ios') {
      recorderRef.current = new IosRecorder(voiceDuration, onChunk);
    }
    await recorderRef.current!.start();
  };

  const audioStop = async () => {
    await recorderRef.current.stop();
    console.log('sending voice end');
    sendVoiceEnd(msgLabel);
  };
  return {
    audioStart,
    audioStop,
  };
};

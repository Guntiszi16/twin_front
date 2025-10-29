import { Buffer } from 'buffer';
import AudioRecorderPlayer, {
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
  AVLinearPCMBitDepthKeyIOSType,
  AudioSet,
} from 'react-native-audio-recorder-player';
import RNFS from 'react-native-fs';
import {Platform} from "react-native";
import {AVModeIOSOption} from "react-native-audio-recorder-player/index";
import {StreamRecorder, WavConfig, IRecorder} from '@twin-shared'
export class IosRecorder extends StreamRecorder<Buffer> {
  private _recorder: AudioRecorderPlayer = new AudioRecorderPlayer();

  async init(): Promise<void> {
    // Starting an iOS recorder for the first time is a bit slow,
    // so we do it here to avoid the delay when the user starts recording.
    const dummy = new IosRecorder(1, () => {});
    await dummy._start();
    await dummy._stop();
  }

  async _start() {
    await this._recorder.setSubscriptionDuration(this.chunkDuration);
    await this._record(1);
  }

  async _record(seqNo: number) {
    await this._recorder.startRecorder(this._path(seqNo), this._config);

    this._recorder.addRecordBackListener(async () => {
      const filePath = await this._recorder.stopRecorder();
      this._recorder.removeRecordBackListener();
      await this._onFile(filePath, seqNo);
      this._isRecording && await this._record(seqNo + 1);
    });
  }

  async _onFile(filePath: string, seqNo: number) {
    const data = await RNFS.readFile(filePath, 'base64');
    this.onChunk(Buffer.from(data, 'base64'), seqNo);
  }

  _path(seqNo: number): string {
    console.log("Recorder path:", `file://${RNFS.DocumentDirectoryPath}/${this._uniqueFileName}-p${seqNo}.wav`);
    return `file://${RNFS.DocumentDirectoryPath}/${this._uniqueFileName}-p${seqNo}.wav`;
  }

  get _config(): AudioSet {
    return {
      AVFormatIDKeyIOS: AVEncodingOption?.wav,
      AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType?.max,
      AVLinearPCMBitDepthKeyIOS: AVLinearPCMBitDepthKeyIOSType?.bit16,
      AVModeIOS: AVModeIOSOption?.videochat,
      AVSampleRateKeyIOS: WavConfig.sampleRate,
      AVNumberOfChannelsKeyIOS: WavConfig.channels,
    };
  }
}

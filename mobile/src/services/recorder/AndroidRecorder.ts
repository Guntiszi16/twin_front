import {Buffer} from 'buffer';
import AudioRecord, {Options} from 'react-native-audio-record';
import {StreamRecorder, WavConfig, IRecorder} from '@twin-shared'

export class AndroidRecorder extends StreamRecorder<Buffer> {
  private readonly _bufferFlushSize: number;
  private _seqNo = 1;
  private _buffer = Buffer.alloc(0);

  constructor(
    chunkDuration: number,
    onChunk: (buffer: Buffer, seqNo: number) => void,
  ) {
    super(chunkDuration, onChunk);
    this._bufferFlushSize = WavConfig.sampleRate * 2 * chunkDuration;
  }

  async _start() {
    AudioRecord.init(this._config);

    AudioRecord.on('data', async (data: string) => {
      const chunk = Buffer.from(data, 'base64');
      this._buffer = Buffer.concat([this._buffer, chunk]);
      this._shouldFlushBuffer() && this._flushBuffer();
    });

    AudioRecord.start();
  }

  async _stop() {
    await AudioRecord.stop();

    this._buffer.length > 0 && this._flushBuffer();

    this._seqNo = 1;
    this._buffer = Buffer.alloc(0);
  }

  private _shouldFlushBuffer(): boolean {
    return this._buffer.length >= this._bufferFlushSize;
  }

  private _flushBuffer() {
    this.onChunk(this._buffer, this._seqNo++);
    this._buffer = Buffer.alloc(0);
  }

  get _config(): Options {
    return {
      sampleRate: WavConfig.sampleRate,
      channels: WavConfig.channels,
      bitsPerSample: WavConfig.bitsPerSample,
      audioSource: 6,
      wavFile: `${this._uniqueFileName}.wav`,
    };
  }
}

import { Buffer } from 'buffer';
import { AudioBufferSourceNode, AudioContext } from 'react-native-audio-api';

export interface AudioChunk {
  stream_id: string;
  chunk_id: number;
  msg: string; // base64
  is_last: boolean;
  sample_rate: number;
}

export class AudioStreamPlayer {
  private audioContext = new AudioContext();
  private currentStreamId: string | null = null;
  private expectedChunkId = 0;
  private sampleRate = 24000;
  private pcmQueue: Float32Array[] = [];
  private isPlaying = false;
  private sourceNode: AudioBufferSourceNode | null = null;
  private gainNode = this.audioContext.createGain();
  constructor() {
    this.gainNode.connect(this.audioContext.destination);
    this.gainNode.gain.value = 1.0; // full volume
  }
 

  public stopAudio() {
    if (this.sourceNode) {
      try {
        this.sourceNode.stop();
        this.sourceNode.disconnect();
      } catch (e) {
      }
      this.sourceNode = null;
    }
    this.pcmQueue = [];
    this.isPlaying = false;
    this.expectedChunkId = 0;
    this.currentStreamId = null;
   }

  public async handleChunk(chunk: AudioChunk) {
       if (chunk.sample_rate !== this.sampleRate) {
           this.sampleRate = chunk.sample_rate;
      }

    if (chunk.stream_id !== this.currentStreamId) {
      this.stopAudio();
      this.currentStreamId = chunk.stream_id;
      this.expectedChunkId = 0;
    }

    if (chunk.chunk_id !== this.expectedChunkId) {
       return;
    }

    this.expectedChunkId++;

    try {
      const pcm = this.base64ToPCM(chunk.msg); 
      this.pcmQueue.push(pcm);      
        if (!this.isPlaying) { 
          requestAnimationFrame(() => this.playBufferedAudio());
        }
      
    } catch (err) {
    }
  }

  private async playBufferedAudio() {
    if (this.isPlaying || this.pcmQueue.length === 0) return;

    const totalSamples = this.pcmQueue.reduce((sum, buf) => sum + buf.length, 0);
    const combined = new Float32Array(totalSamples);
    let offset = 0;

    for (const buf of this.pcmQueue) {
      combined.set(buf, offset);
      offset += buf.length;
    }

    this.pcmQueue = [];

    const buffer = this.audioContext.createBuffer(1, combined.length, this.sampleRate);
    buffer.copyToChannel(combined, 0, 0);

    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(this.gainNode);

    source.onEnded = () => {
       this.isPlaying = false;

       if (this.pcmQueue.length > 0) {
          requestAnimationFrame(() => this.playBufferedAudio());
       }else{
        this.stopAudio();
      }
    };

    this.sourceNode = source;
    this.isPlaying = true;
    source.start(0);
  }

  private base64ToPCM(base64: string): Float32Array {
    const buffer = Buffer.from(base64, 'base64');
    const int16 = new Int16Array(buffer.buffer, buffer.byteOffset, buffer.byteLength / 2);
    const float32 = new Float32Array(int16.length);
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / 32768;
    }
    return float32;
  }
}

export const audioStreamPlayer = new AudioStreamPlayer();
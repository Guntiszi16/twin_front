import { IRecorder } from "./IRecorder";

export abstract class StreamRecorder<T> implements IRecorder {
    protected _time = new Date().getTime();
    protected _isRecording = false;

    constructor(
        protected readonly chunkDuration: number,
        protected readonly onChunk: (bytes: T, seqNo: number) => void
    ) {
    }

    async _start() {
        // Do nothing
    }

    async _stop() {
        // Do nothing
    }

    async init(): Promise<void> {
    }

    async start(): Promise<void>{
        if (this._isRecording) {
            return;
        }

        this._isRecording = true;
        this._time = new Date().getTime();

        await this._start();
    }

    async stop(): Promise<void> {        
        await this._stop();

        this._isRecording = false;
        await new Promise(resolve => setTimeout(resolve, this.chunkDuration * 1000));
    }

    protected get _uniqueFileName(): string {
        return `AudioVoiceAssistant-${this._time}`;
    }
}

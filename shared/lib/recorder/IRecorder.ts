export interface IRecorder {
    init(): Promise<void>;
    start(): Promise<void>;
    stop(): Promise<void>;
}

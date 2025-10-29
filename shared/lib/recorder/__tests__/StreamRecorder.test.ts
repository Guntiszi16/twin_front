import { StreamRecorder } from '../StreamRecorder';

class MockStreamRecorder extends StreamRecorder<Uint8Array> {
    async _start() {
        // Simulate starting the recording
        this._isRecording = true;
    }

    async _stop() {
        // Simulate stopping the recording
        this._isRecording = false;
    }
}

describe('StreamRecorder', () => {
    let recorder: MockStreamRecorder;
    const chunkDuration = 1; // seconds
    const onChunk = jest.fn();

    beforeEach(() => {
        recorder = new MockStreamRecorder(chunkDuration, onChunk);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('should initialize correctly', async () => {
        expect(recorder).toBeDefined();
        expect(recorder['chunkDuration']).toBe(chunkDuration);
        expect(recorder['_isRecording']).toBe(false);
    });

    test('should start recording', async () => {
        await recorder.start();
        expect(recorder['_isRecording']).toBe(true);
        expect(recorder['_time']).toBeGreaterThan(0);
    });

    test('should not start recording if already recording', async () => {
        await recorder.start();
        await recorder.start(); // Call start again
        expect(recorder['_isRecording']).toBe(true);
    });

    test('should stop recording', async () => {
        await recorder.start();
        await recorder.stop();
        expect(recorder['_isRecording']).toBe(false);
    });

    test('should create a unique file name', () => {
        const uniqueFileName = recorder['_uniqueFileName'];
        expect(uniqueFileName).toMatch(/^AudioVoiceAssistant-\d+$/); // Check if it matches the pattern
    });
});
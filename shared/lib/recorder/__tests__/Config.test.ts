
import { WavConfig } from '../Config'; 
describe('WavConfig', () => {
  it('should have the correct sample rate', () => {
    expect(WavConfig.sampleRate).toBe(16000);
  });

  it('should have the correct number of channels', () => {
    expect(WavConfig.channels).toBe(1);
  });

  it('should have the correct bits per sample', () => {
    expect(WavConfig.bitsPerSample).toBe(16);
  });

  it('should have all required properties', () => {
    expect(WavConfig).toHaveProperty('sampleRate');
    expect(WavConfig).toHaveProperty('channels');
    expect(WavConfig).toHaveProperty('bitsPerSample');
  });
});
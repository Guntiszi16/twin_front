import Sound from 'react-native-sound';

if (Sound.setCategory) {
  Sound.setCategory('Playback', true);
}

let sound: Sound | null = null;

export default function playAudio(path: string) {
  return new Promise((resolve, reject) => {
    // Stop any existing sound
    if (sound) {
      sound.stop();
      sound.release();
      sound = null;
    }

    // Create a new sound instance
    sound = new Sound(path, '', error => {
      if (error) {
        console.error('Error loading the sound:', error);
        reject(error);
        return;
      }

      // Play the sound
      sound?.play(success => {
        if (!success) {
          console.error('Failed to play the sound');
          reject(new Error('Failed to play the sound'));
        } else {
          resolve(success);
        }
      });
    });
  });
}
// Stop audio function
export function stopAudio() {
  if (sound) {
    sound.stop(() => {
      console.log('Audio stopped');
    });
    sound.release();
    sound = null;
  }
}


import RNFS from 'react-native-fs';


export default async function WriteAudio(data: any) {
    const audioFilePath = `${RNFS.DocumentDirectoryPath}/audio.mp3`;
    try {
        await RNFS.writeFile(audioFilePath, data, 'base64');
        console.log('File was recorded:', audioFilePath);
        return audioFilePath
      } catch (error) {
        console.error('Error recording file:', error);
      }
}
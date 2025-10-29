import WriteAudio from "./writeAudio";
import playAudio from "./playAudio";

export default async function writeAndPlayAudio(data: any) {
    const path = await WriteAudio(data)
    if(path) {
        playAudio(path)
            .then(() => {
                console.log('Audio played successfully');
            })
            .catch(error => {
                console.error('Error playing audio:', error);
            });
    }
}
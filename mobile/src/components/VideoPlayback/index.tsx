import React from 'react';
import { 
  Image,
  Pressable,
  Text,
  View,
  InteractionManager,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

import styles from './styleSheet'; 
interface VideoPlaybackProps {
  component: any;
}

export const VideoPlayback = (props: VideoPlaybackProps) => {
  const VIDEO_MIN_HEIGHT = 200;
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { component } = props;
  const videoDescription = component.description
    ? component.description
    : 'Video';
  const renderThumbView = () => {
    return (
      <View
        style={[
          styles.thumbContainer,
          {
            minHeight: VIDEO_MIN_HEIGHT,
          },
        ]}>
        <Text style={styles.thumbText}>{videoDescription}</Text>
        <Pressable
          onPress={() => {
            // Navigate to VideoScreen with the component data
            const fileName1 = url.split('/').pop().split('?')[0];
            if (url.includes('youtu') || url.includes('youtube')) {
               navigation.navigate('YoutubeVideoScreen', { component });

            } else if (fileName1.includes('mp4')) {
              navigation.navigate('VideoScreen', { component });
            } else {
               navigation.navigate('VlcVideoScreen', { component });
            } 
          }}>
          <Image
            source={require('@twin-shared/lib/assets/icons/play_btn.png')}
            style={styles.playpauseThumb}
          />
        </Pressable>
      </View>
    );
  };


  let url = component?.video_url;
  url = url.replace(
    'https://www.dropbox.com',
    'https://dl.dropboxusercontent.com',
  );

  url = url.replace(
    'dl=0',
    'raw=1',
  );
  url = url.replace(
    'dl=1',
    'raw=1',
  );

  return renderThumbView()
};

export default VideoPlayback;

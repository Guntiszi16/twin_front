import React from 'react';
import {View, Dimensions} from 'react-native';
import Video from 'react-native-video';
import {
  useVideoPicker,
  getMasterVideo,
  TwinPlatform,
} from '@twin-shared';

export const VideoBackground = () => {
  const {video, setNextVideo, isMaster} = useVideoPicker(TwinPlatform.Ios);
  const masterVideo = getMasterVideo(TwinPlatform.Ios)
  const {height} = Dimensions.get('window');

  return (
    <View style={{display: 'flex'}}>
      <Video
        key={`m-${masterVideo.id}`}
        muted={masterVideo.muted}
        playWhenInactive={true}
        repeat={masterVideo.repeat}
        preventsDisplaySleepDuringVideoPlayback={false}
        source={masterVideo.path}
        resizeMode="cover"
        hideShutterView={true}
        paused={true}
        style={{
          height: height,
          position: 'absolute',
          left: 0,
          top: 0,
          alignItems: 'stretch',
          bottom: 0,
          right: 0,
        }}
        onEnd={() => setNextVideo()}
      />

      <Video
        key={`c-${video.id}`}
        muted={video.muted}
        playWhenInactive={true}
        repeat={video.repeat}
        preventsDisplaySleepDuringVideoPlayback={false}
        source={video.path}
        hideShutterView={true}
        resizeMode="cover"
        style={{
          height: height,
          position: 'absolute',
          top: 0,
          left: 0,
          alignItems: 'stretch',
          bottom: 0,
          right: 0,
        }}
        onEnd={() => setNextVideo()}
      />
    </View>
  );
};

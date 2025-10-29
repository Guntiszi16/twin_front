import Slider from '@react-native-community/slider';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Video from 'react-native-video';
import styles from '../VideoScreen/styleSheet';

import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AppDispatch, useAppDispatch } from '../../app/store';
import { setActiveVideoId } from '../../features/message/messageSlice';
import { useActiveVideo } from '../../hooks/useActiveVideo';
import { useFullscreenBackHandler } from '../../hooks/useFullscreenBackHandler';
import { formatTime } from '../../utility';


interface VideoScreenRouteParams {
  component: any;
}

const VideoScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { component } = route.params as VideoScreenRouteParams;
  const [url, setUrl] = useState<string | undefined>();
  const [fullScreen, setFullscreen] = useState(true);
  const rewindTime = component.rewind_skip_seconds;
  const forwordTime = component.rewind_skip_seconds;
  const videoDescription = component.description
    ? component.description
    : 'Video';

 
   const [currentTime, setCurrentTime] = useState(0); // Elapsed time in seconds
  const [duration, setDuration] = useState(0); // Total video duration in seconds
  const [paused, setPaused] = useState(false); // Control play/pause
  const [isSeeking, setIsSeeking] = useState(false); // Track if user is scrubbing
  const [oldPauseStatus, setOldPauseStatus] = useState(false); // Track if user is scrubbing
  const videoRef = useRef<any>(null); 

  const [loading, setLoading] = useState(false); 
  const [headerVisible, setHeaderVisible] = useState(true);
 
  const dispatch: AppDispatch = useAppDispatch(); 

 useActiveVideo(component, setUrl);
 useFullscreenBackHandler(); 
 
  const onLoad = (data: {
    naturalSize: { width: number; height: number };
    duration: number;
  }) => {
    setLoading(false);
    const { width, height } = data.naturalSize
      ? data.naturalSize
      : { width: 0, height: 0 };

    setDuration(data.duration); 
  };

  const onLoadStart = () => {
    setLoading(true);
    setHeaderVisible(true);
   };

  const onBuffer = (isBuffering: { isBuffering: boolean }) => {
    setLoading(isBuffering.isBuffering);
  };

  const onSlidingComplete = (value: number) => {
    videoRef?.current?.seek(value);
    handleInteraction();
    setPaused(oldPauseStatus);
    setIsSeeking(false);
    setTimeout(() => {
      !paused && setLoading(true);
    }, 10); 
  };


  const handleInteraction = () => {
    setHeaderVisible(true);
  };
 

useEffect(() => {
  if (headerVisible) {
  
    const timer = setTimeout(() => {
      if(!isSeeking){
          setHeaderVisible(false); 
      }
    }, 3000);
    return () => clearTimeout(timer);
  }
}, [headerVisible, isSeeking]);


  const onProgress = (data: { currentTime: number }) => {
    setLoading(false);
    setCurrentTime(data.currentTime);
  };

  const onSlidingStart = () => {
    setIsSeeking(true);
    handleInteraction();
    setOldPauseStatus(paused);
    setPaused(true);
  }

  const renderController = () => {
    if (!headerVisible && !loading ) return null;

    const skipBackward = () => {
      if (rewindTime > 0) {
        videoRef?.current?.seek(Math.max(currentTime - rewindTime, 0));
         handleInteraction();
      }
    };

    const skipForward = () => {
      if (forwordTime > 0) {
        videoRef?.current?.seek(Math.min(currentTime + forwordTime, duration));
        handleInteraction();
      }
    };

    return (
      <View
        style={[styles.controlContainer, { paddingBottom: fullScreen ? 22 : 12 }]}>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration}
          value={currentTime}
          minimumTrackTintColor="#ff0000"
          maximumTrackTintColor="rgba(150,150,150,0.9)"
          thumbTintColor="#ffffff"
          onSlidingStart={onSlidingStart}
          onSlidingComplete={onSlidingComplete}
        />
        <View style={[styles.controls]}>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </Text>
          </View>
          <View
            style={styles.contrlButtonContainer}>
            <TouchableOpacity
              onPress={skipBackward}
              style={styles.controlButton}>
              <View>
                <Image
                  source={require('@twin-shared/lib/assets/icons/rewind-button.png')}
                  style={styles.rewindBtn}
                />
                <View style={styles.timeContainerForword}>
                  <Text style={styles.rewindText}>{rewindTime}s</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setPaused(!paused);
                handleInteraction();
              }}
              style={styles.playPauseBtnContainer}>
              <Image
                source={
                  paused
                    ? require('@twin-shared/lib/assets/icons/play_btn.png')
                    : require('@twin-shared/lib/assets/icons/pause.png')
                }
                style={styles.playpause}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={skipForward}
              style={styles.controlButton}>
              <View>
                <Image
                  source={require('@twin-shared/lib/assets/icons/refresh.png')}
                  style={styles.forwordBtn}
                />
                <View style={styles.timeContainerForword}>
                  <Text style={styles.rewindText}>{forwordTime}s</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.fullScreenContainer}>
            <TouchableOpacity
              onPress={() => {
                 navigation.goBack();
              }}
              style={{ padding: 12 }}
            >
              <Image
                source={fullScreen ? require('@twin-shared/lib/assets/icons/full_screen.png') :
                  require('@twin-shared/lib/assets/icons/expand.png')
                }
                style={styles.expandBtn}
              />
            </TouchableOpacity>
          </View>
        </View>
       </View>
       
    );
  };

  // Transparent header component
  const renderHeader = () => {
    if (!headerVisible && !loading) return null;

    return (
      <View style={styles.header}>
        <View style={styles.headerSafeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Text style={styles.backIcon}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {videoDescription}
            </Text>
            <View style={styles.headerRight} />
          </View>
        </View>
      </View>
    );
  };

  const renderSimpleVideoPlayer = () => {
    return (<View style={styles.container}> 
      <View style={[styles.videoWrapper]}>
        <TouchableOpacity
          activeOpacity={1}
          style={{
            width: '100%',
            height: '100%',
          }}
          onPress={handleInteraction}
        >
          <Video
            ref={videoRef}
            volume={1}
            source={{ uri: url }}
            style={{
              width: '100%',
              height: '100%',
            }}
            onLoad={onLoad}
            onLoadStart={onLoadStart}
            onBuffer={onBuffer}
            resizeMode="contain"
            paused={paused || isSeeking}
            onProgress={onProgress}
            controls={false}
            onEnd={() => {
                if (component?.on_stop_exit_full_screen ?? true) {
                    //Exit from FUllscreen
                     setTimeout(() => {
                      dispatch(setActiveVideoId(undefined));
                     }, 100);
                     navigation.goBack();
                }
                  setCurrentTime(0);
                  videoRef?.current?.seek(0);
                  videoRef?.current?.seek(0);
                  setPaused(true); 
                  handleInteraction();

            }}
            fullscreen={false}
          />
          {renderController()}

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )}
        </TouchableOpacity>

      </View>
    </View>
    );
  };
  return (
    <SafeAreaProvider>
    <SafeAreaView style={{flex:1, backgroundColor:'black'}} edges={['top', 'bottom', 'left', 'right', ]} >
    <View style={styles.container}>
      <StatusBar hidden  backgroundColor={'black'}/>
      {renderHeader()}
      <View style={styles.videoContainer}>
        {renderSimpleVideoPlayer()}
      </View>
    </View>
    </SafeAreaView>
    </SafeAreaProvider>
  );
};

 

export default VideoScreen;

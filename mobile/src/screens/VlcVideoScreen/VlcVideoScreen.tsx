import Slider from '@react-native-community/slider';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  Platform,
  Pressable,
  StatusBar,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import RNFS from 'react-native-fs';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { VLCPlayer } from 'react-native-vlc-media-player';
import styles, { Colors } from '../VlcVideoScreen/styleSheet';


import { useNavigation, useRoute } from '@react-navigation/native';
import Orientation from 'react-native-orientation-locker';
import { AppDispatch, useAppDispatch } from '../../app/store';
import { setActiveVideoId } from '../../features/message/messageSlice';
import { useActiveVideo } from '../../hooks/useActiveVideo';
import { useFullscreenBackHandler } from '../../hooks/useFullscreenBackHandler';
import { ThemeContext } from '../../providers';
 
interface VlcVideoScreenRouteParams {
  component: any;
}

const VlcVideoScreen = () => {
  const navigation = useNavigation();
  const { allowFontScaling } = useContext(ThemeContext);

  const route = useRoute();
  const { component } = route.params as VlcVideoScreenRouteParams;
  const [url, setUrl] = useState<string>('');
  const [key, setKey] = useState(0);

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

  const [loading, setLoading] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [seekValue, setSeekValue] = useState(0);
  const videoRef = useRef<any>(null);


  const dispatch: AppDispatch = useAppDispatch();

  const { width: winW, height: winH } = useWindowDimensions();
  const [videoSize, setVideoSize] = useState({ width: 0, height: 0 });
  const [playerSizeFull, setPlayerSizeFull] = useState({ width: 0, height: 0 });
  const [snapshotPath, setSnapshotPath] = useState(null);
  const [snapshotOrientation, setSnapshotOrientation] = useState<'PORTRAIT' | 'LANDSCAPE' | null>(null);
  const [currentOrientation, setCurrentOrientation] = useState<'PORTRAIT' | 'LANDSCAPE'>('PORTRAIT');

  
  useEffect(() => {
  // Get initial orientation
  Orientation.getDeviceOrientation((o) => {
    if (o === 'LANDSCAPE-LEFT' || o === 'LANDSCAPE-RIGHT') {
      setCurrentOrientation('LANDSCAPE');
    } else {
      setCurrentOrientation('PORTRAIT');
    }
  });

  // Listen for changes
  const orientationListener = (o: any) => { 
    if (o === 'LANDSCAPE-LEFT' || o === 'LANDSCAPE-RIGHT') {
      setCurrentOrientation('LANDSCAPE');
    } else if (o.includes('PORTRAIT')) {
      setCurrentOrientation('PORTRAIT');
    } 
  };
  Orientation.addDeviceOrientationListener(orientationListener);

  return () => {
    Orientation.removeDeviceOrientationListener(orientationListener);
  };
}, []);


   useEffect(() => {
      if (videoSize?.width && videoSize?.height) {
        const aspect = videoSize.width / videoSize.height;
        let newWidth = winW;
        let newHeight = newWidth / aspect;
        if (newHeight > winH) {
          newHeight = winH;
          newWidth = newHeight * aspect;
        }
        setPlayerSizeFull({ width: newWidth, height: newHeight });
      }
    }, [videoSize, winW, winH]);

 
  useActiveVideo(component, setUrl); 
  useFullscreenBackHandler();


  const handleInteraction = () => {
    setHeaderVisible(true);
  };

  const skipBackward = () => {
    if (isSeeking) {
      return;
    }
    setIsSeeking(true);
    handleInteraction();
    let value = (currentTime - rewindTime) / duration;
    if (value < 0) {
      value = 0;
    }
    const seekTime = value * duration; // Convert back to video time
    videoRef?.current?.seek(value);
    setCurrentTime(Math.max(currentTime - rewindTime, 0));
    setSeekValue(value);
    setIsSeeking(false);
  };

  const skipForward = () => {
    if (isSeeking) {
      return;
    }
    //slide start
    setIsSeeking(true);
    handleInteraction();
    //slide end
    let value = (currentTime + forwordTime) / duration;
    if (value > 1) {
      value = 1;
    }
    videoRef?.current?.seek(value);
    setCurrentTime(Math.min(currentTime + forwordTime, duration));
    setSeekValue(value);
    setIsSeeking(false);
  };

  const onSlidingComplete = (value: number) => {
    videoRef?.current?.seek(value);
    handleInteraction();
    setIsSeeking(false);
    setTimeout(() => {
      !paused && setLoading(true);
    }, 10);
    setPaused(oldPauseStatus);
    setCurrentTime(value * duration);
  };

  const onSlidingStart = () => {
    setIsSeeking(true);
    handleInteraction();
    setOldPauseStatus(paused);
    setPaused(true);
  };



  // Auto-hide header after 3 seconds
  useEffect(() => {
    if (headerVisible) {
      const timer = setTimeout(() => {
        if (!isSeeking) {
          setHeaderVisible(false);
        }
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [headerVisible]);



  const formatTime = (time: number) => {
    const hrs = Math.floor(time / 3600);
    const mins = Math.floor((time % 3600) / 60);
    const secs = Math.floor(time % 60);
    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    } else {
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
  };

  const onProgressVlc = (data: any) => {
    setCurrentTime(data.currentTime / 1000);
    setDuration(data.duration / 1000);
    if (data.duration > 0) {
      setSeekValue(data.currentTime / data.duration);
      setLoading(false);
    }
  }; 

  const handleSnapshot = async(event) => {
    const { success, path, error } = event;
    if (success) {
      const uri = Platform.OS === 'android' ? `file://${path}` : path;
      setSnapshotPath(uri); 
       // Capture current orientation
       await Orientation.getDeviceOrientation((o) => {
        if (o === 'LANDSCAPE-LEFT' || o === 'LANDSCAPE-RIGHT') {
          setSnapshotOrientation('LANDSCAPE');
        } else {
          setSnapshotOrientation('PORTRAIT');
        }
      });
     }
  };


  const renderController = () => {
    if (!headerVisible && !loading && !isSeeking) return null;    
    return (
      <View
        style={[styles.controlContainer, { paddingBottom: 22 }]}>
        <Slider
          style={styles.slider}
          value={seekValue}
          minimumValue={0}
          maximumValue={1}
          minimumTrackTintColor={Colors.minimumTrackTintColor}
          maximumTrackTintColor={Colors.maximumTrackTintColor}
          thumbTintColor={Colors.seekThumbColor}
          onSlidingStart={onSlidingStart}
          onSlidingComplete={onSlidingComplete}
        />
        <View style={[styles.controls]}>
          <View style={styles.timeContainer}>
            <Text allowFontScaling={allowFontScaling} style={styles.timeText}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </Text>
          </View>
          <View
            style={styles.controlBtnContainer}>
            <TouchableOpacity
              onPress={() => {
                currentTime > rewindTime && skipBackward();
              }}
              style={styles.controlButton}>
              <View style={[{ opacity: currentTime > rewindTime ? 1 : 0.5 }]}>
                <Image
                  source={require('@twin-shared/lib/assets/icons/rewind-button.png')}
                  style={styles.rewindBtn}
                />
                <View style={styles.timeContainerForword}>
                  <Text allowFontScaling={allowFontScaling} style={styles.rewindText}>{rewindTime}s</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                if (currentTime === 0 && paused) {
                  setKey(prevKey => prevKey + 1);
                  setLoading(true);
                  setTimeout(() => {
                    setPaused(!paused);
                    handleInteraction();
                  }, 100);
                } else {
                  setPaused(!paused);
                  handleInteraction();
                }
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
              onPress={() => {
                currentTime + rewindTime < duration && skipForward();
              }}
              style={styles.controlButton}>
              <View
                style={[
                  { opacity: currentTime + rewindTime < duration ? 1 : 0.5 },
                ]}>
                <Image
                  source={require('@twin-shared/lib/assets/icons/refresh.png')}
                  style={styles.forwordBtn}
                />
                <View style={styles.timeContainerForword}>
                  <Text allowFontScaling={allowFontScaling} style={styles.rewindText}>{forwordTime}s</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.fullScreenContainer}>
            <TouchableOpacity
              onPress={() => {
                navigation.goBack()
              }}
              style={{ padding: 12 }}>
              <Image
                source={require('@twin-shared/lib/assets/icons/full_screen.png')}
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
    if (!paused && !headerVisible && !loading) return null;
    return (
      <View style={styles.header}>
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
    );
  };

   
  const takeSnapshot = () => {
        const fileName = `vlc_snapshot_${Date.now()}.png`;
        const path = `${RNFS.CachesDirectoryPath}/${fileName}`;
        videoRef.current.snapshot(path);
        let data = videoRef.current.snapshot();
   };
  

  const renderSimpleVideoPlayer = () => {
    const videoWidth_ = playerSizeFull?.width > 0 ? playerSizeFull.width : '100%';
    const videoHeight_ = playerSizeFull?.height > 0 ? playerSizeFull.height : '100%'; 

    return (<View style={[styles.container, {width:Dimensions.get('window').width , height:Dimensions.get('window').height}]}>
        <TouchableOpacity
          activeOpacity={1}
          style={{
           width:Dimensions.get('window').width , height:Dimensions.get('window').height,
            justifyContent: 'center', alignItems: 'center',
           }}
          onPress={handleInteraction}
        >
          <VLCPlayer 
            key={component?.comp_id + '_' + key}
            ref={videoRef}
            onSnapshot={handleSnapshot} 
            source={{
              uri: url,
              initType: 2,
              initOptions: [
                "--codec=avcodec",
                "--adaptive-logic=lowest",  // Set lowest adaptive quality if applicable
                "--network-caching=2000",     // Adjust caching for smoother playback
                "--rtsp-caching=2000",
                "--tcp-caching=2000",
                "--realrtsp-caching=2000",
                "--no-stats",
                "--avcodec-skiploopfilter=4", // Skip loop filters for better performance
                "--avcodec-skip-frame=nonref", // Skip non-reference frames to reduce load
                "--avcodec-skip-idct=nonref",  // Skip inverse DCT for non-reference frames
              ],
            }}
            playInBackground={false}
            resizeMode="contain"
            paused={isSeeking || paused}
            onPlaying={data => {
              setSnapshotPath(null);
              setLoading(false);
              handleInteraction();
             }}
            volume={1}
            style={{
              width: videoWidth_,
              height: videoHeight_,
            }}
            repeat={false}
            onPaused={()=>{
              takeSnapshot();
            }}
            onLoad={data => {
              const {width, height} = data.videoSize
                ? data.videoSize
                : {width: 0, height: 0};
              if (width && height) {
                setVideoSize({width, height});
              } 
              setLoading(false);
              setDuration(data.duration);
             }}
            onProgress={onProgressVlc}
            onBuffering={(): void => {
              // !paused && setLoading(true);
            }}
            onStopped={() => {
              // !paused && setLoading(true);
            }}
            onEnd={data => {
              setPaused(true);
              takeSnapshot();
              setTimeout(() => {
                videoRef?.current?.seek(0);
                setCurrentTime(0);
                setSeekValue(0);
                if (component?.on_stop_exit_full_screen ?? true) {
                  setLoading(true);
                  dispatch(setActiveVideoId(undefined));
                  navigation.goBack();
                }
              }, 100);
            }}
            onError={err => {
              Alert.alert('Error', 'Video not supported');
              console.error(err);
            }}
          />
          {renderController()}
          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          )}
        </TouchableOpacity> 
        {(!isSeeking && paused && snapshotPath) ? renderThumbView(): null }
    </View>
    );
  };

 const renderThumbView = () => {
   let resizeMode = 'center';
   if (snapshotOrientation === 'PORTRAIT') {
     resizeMode = currentOrientation === 'PORTRAIT' ? 'contain' : 'cover';
   } else if (snapshotOrientation === 'LANDSCAPE' && currentOrientation === 'LANDSCAPE') {
     resizeMode = 'cover';
   }  
    return (
      <View 
        style={[
          styles.thumbContainer
        ]} 
      > 
      <Image
        style={{ width: '100%', height: '100%', position: 'absolute' }}
        resizeMode={resizeMode}
        source={{ uri: snapshotPath }}
      />
         <Pressable
          onPress={() => {
            setSnapshotPath(undefined); 
            if (currentTime === 0 && paused) {
              setKey(prevKey => prevKey + 1);
              setLoading(true);
              setTimeout(() => {
                setPaused(!paused);
                handleInteraction();
               }, 100); 
            } else {
              setPaused(!paused);
              handleInteraction();
            }
          }}>
          <Image
            key={resizeMode}
            source={require('@twin-shared/lib/assets/icons/play_btn.png')}
            style={styles.playpauseThumb}
          />
        </Pressable> 
      </View>
    );
  };
  
  return (<SafeAreaProvider>
    <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }} edges={['top', 'bottom', 'left', 'right',]} >
      <View style={styles.container}>
        <StatusBar hidden />
        {renderHeader()}
        <View style={styles.videoContainer}>
           {renderSimpleVideoPlayer()}            
        </View>
      </View>
    </SafeAreaView>
  </SafeAreaProvider>
  );
}; 

export default VlcVideoScreen;

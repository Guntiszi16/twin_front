import React, {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../app/store';

import {
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  UIManager,
  Image,
  Alert,
} from 'react-native';
import styles from './styleSheet';
import Video from 'react-native-video';
import Slider from '@react-native-community/slider';
import {formatTime} from '../../utility';
import { setActiveVideoId } from '../../features/message/messageSlice';

UIManager.setLayoutAnimationEnabledExperimental &&
  UIManager.setLayoutAnimationEnabledExperimental(true);

const volumeControlTime = 3000;

export const AudioPlayback = ({component}: {component: any}) => {
  const rewindTime = component.rewind_skip_seconds;
  const forwordTime = component.rewind_skip_seconds; 

  const dispatch = useDispatch();
  const {activeVideoId} = useSelector((state: RootState) => state.message);

  const [paused, setPaused] = useState(true);
  const [isLiveStream, setIsLiveStream] = useState(false);
  const [oldPauseStatus, setOldPauseStatus] = useState(false); // Track if user is scrubbing

  const playerRef = useRef(null);
  const [totalLength, setTotalLength] = useState(0);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(1);
  const [volumeControl, setVolumeControl] = useState(false);
  const [repeat, setRepeat] = useState(false); 

  useEffect(() => {
    if (component.comp_id !== activeVideoId) {
      setPaused(true); 
    }
  }, [ activeVideoId, component]);
  

  const onSlidingStart = () => {
    setOldPauseStatus(paused);
    setPaused(true);
  };

  const onSlidingComplete = time => {
    time = Math.round(time);
    setCurrentPosition(time);
    playerRef && playerRef?.current.seek(time);
    setCurrentPosition(time);
    setPaused(oldPauseStatus);
  };

  const fixDuration = data => { 
    if (Math.floor(data.duration) === 0) {
      setIsLiveStream(true);
    } else {
      setIsLiveStream(true); 
    }
    setLoading(false);
    setTotalLength(Math.floor(data.duration));
  };

  const setTime = data => {
    setCurrentPosition(Math.floor(data.currentTime));
    if (isLiveStream) {
      if (totalLength <= Math.floor(data.currentTime)) {
        setTotalLength(Math.floor(data.currentTime));  
      }
    }
  };

  const resetAudio = () => {
    if (!repeat) {
      setPaused(true);
    }
    setCurrentPosition(0);
    playerRef && playerRef.current.seek(0);
  };
  
  const skipBackward = () => {
    if (rewindTime > 0) {
      playerRef?.current?.seek(Math.max(currentPosition - rewindTime, 0));
         
    }
  };
  const skipForward = () => {
    if (forwordTime > 0) {
      playerRef?.current?.seek(Math.min(currentPosition + forwordTime, totalLength));
     }
  };

  const renderController = (isFullScreen = false) => {
  

    return (
      <View
        style={[styles.controlContainer]}>
       

        {(loading && (
                    <View>
                      <ActivityIndicator size="large" color="#FFF" />
                    </View>
        )) || (
          <View>
            <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={Math.max(totalLength, 1, currentPosition)}
          value={currentPosition}
          minimumTrackTintColor="#ff0000"
          maximumTrackTintColor="rgba(150,150,150,0.9)"
          thumbTintColor="#ffffff"
          onSlidingStart={onSlidingStart}
          onSlidingComplete={onSlidingComplete}
        /> 
       
        <View style={[styles.controls]}>
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>
              {formatTime(currentPosition)} / {formatTime(totalLength)}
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
                    if (paused) {
                      dispatch(setActiveVideoId(component.comp_id)); 
                    }
                    
                setPaused(!paused);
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
          <View  style={styles.fullScreenContainer}>
             
          </View>
            </View>
        </View>
        )}
      </View>
    );
  };

  let url = component?.audio_url;
  url = url.replace(
    'https://www.dropbox.com',
    'https://dl.dropboxusercontent.com',
  );
  url = url.replace('dl=0', 'raw=1');
  url = url.replace('dl=1', 'raw=1');

  return (
    <View style={styles.container}>
      <Video
        audioOnly={true}
        source={{uri: url}}
        ref={playerRef}
        playInBackground={false}
        playWhenInactive={false}
        paused={paused}
        onEnd={resetAudio}
        onLoad={fixDuration}
        onError={() => {
          // Alert.alert('Something went wrong, Check your network connection or Audio is not supported');
        }}
        onLoadStart={() => setLoading(true)}
        onProgress={setTime}
        volume={volume}
        repeat={repeat}
        style={{height: 0, width: 0}}
      /> 
      {renderController()}
    </View>
  );
};

 import { IconOutline } from '@ant-design/icons-react-native';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Dimensions,
  StatusBar,
  TouchableOpacity,
  View
} from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import styles from '../YoutubeVideoScreen/styleSheet';

import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AppDispatch, useAppDispatch } from '../../app/store';
import { useActiveVideo } from '../../hooks/useActiveVideo';
import { useFullscreenBackHandler } from '../../hooks/useFullscreenBackHandler';

interface YoutubeVideoScreenRouteParams {
  component: any;
}

const YoutubeVideoScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { component } = route.params as YoutubeVideoScreenRouteParams;
  const [url, setUrl] = useState<string | undefined>();
  const [playerSize, setPlayerSize] = useState({ width: 0, height: 0 });
  const [controlsVisible, setControlsVisible] = useState(true);
  const [controlTimeout, setControlTimeout] = useState<any>(null);

  const dispatch: AppDispatch = useAppDispatch();

  useEffect(() => {
    if (controlsVisible) {
      resetControlTimeout();
    }
    return () => {
      if (controlTimeout) {
        clearTimeout(controlTimeout);
      }
    };
  }, [controlsVisible]);

  const resetControlTimeout = () => {
    if (controlTimeout) {
      clearTimeout(controlTimeout);
    }
    setControlTimeout(
      setTimeout(() => {
        setControlsVisible(false);
      }, 5000), // 5 sec auto-hide
    );
  };

  const handleInteraction = () => {
    setControlsVisible(true);
    resetControlTimeout();
  };

  const calculateSize = () => {
    const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

    let width = screenWidth;
    let height = (width * 9) / 16;

    // If height is too big, fit by height instead
    if (height > screenHeight) {
      height = screenHeight;
      width = (height * 16) / 9;
    }

    setPlayerSize({ width, height });
  };

  useEffect(() => {
    calculateSize(); // initial
    const subscription = Dimensions.addEventListener("change", calculateSize);
    return () => subscription?.remove();
  }, []);

  useActiveVideo(component, setUrl);
  useFullscreenBackHandler(); 

  // Transparent header component
  const renderHeader = () => {
    // if (!controlsVisible) return null; 
    return (
      <View
        style={[styles.header]}>
        <View style={styles.headerSafeArea}>
          <View style={styles.headerContent}>
            <TouchableOpacity
              onPress={() => {
                 navigation.goBack();
              }}
              style={[styles.backButton ,{opacity : controlsVisible ? 1 :0.7}]}
            >
              <IconOutline 
               name="arrow-left"
               size={30} 
               color={  '#fff'} 
              />
             </TouchableOpacity>
           </View>
        </View>
      </View>
    );
  };

  const extractVideoId = (url: string) => {
    const videoIdRegex =
      /(?:https?:\/\/)?(?:www\.)?youtu(?:\.be|be\.com)\/(?:watch\?v=|v\/|embed\/|shorts\/|)([^\s&?]+)/;
    const match = url.match(videoIdRegex);
    return match ? match[1] : null;
  };

  const onStateChange = useCallback((state: string) => {
    if (state === 'ended') {
      if (component?.on_stop_exit_full_screen ?? true) {
        navigation.goBack();
      }
    }
    handleInteraction();
  }, []);
 

  const renderYoutubePlayer = () => {
    const videoId = url && extractVideoId(url);

    return (<View style={styles.container} >
      <YoutubePlayer
        height={playerSize?.height}
        width={playerSize?.width}
        videoId={videoId || ''}
        play={true}
        onChangeState={onStateChange} 
        initialPlayerParams={{
            preventFullScreen: true, 
         }}
      />
    </View>
    );
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: 'black' }} edges={['bottom', 'left', 'right',]} >
        <View style={styles.container}>
          <StatusBar hidden backgroundColor={'black'} />
          {renderHeader()}
          <View style={styles.videoContainer}>
            {renderYoutubePlayer()}
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default YoutubeVideoScreen;

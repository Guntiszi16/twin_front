import { Dimensions, StyleSheet } from 'react-native';

export const Colors = {
  minimumTrackTintColor: '#ff0000',
  maximumTrackTintColor: 'rgba(150,150,150,0.9)',
  seekThumbColor: '#ffffff'
}
export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'black',
  },
  videoContainer: {
    flex: 1,
  },
  controls: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',

  },
  controlButton: {},

  playPauseBtnContainer: {
    marginHorizontal: 10,
  },
  fullScreenContainer: {
    width: 110,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  timeContainer: {
    alignItems: 'center',
    marginVertical: 5,
    width: 110,

  },
  timeText: {
    color: 'white',
    fontSize: 11,
    paddingHorizontal: 10,
  },
  slider: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: 10,
    marginBottom: 10,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playpause: {
    width: 40,
    height: 40,
    tintColor: 'white',
    resizeMode: 'contain',
  },
  playpauseThumb: {
    width: 55,
    margin: 10,
    height: 55,
    tintColor: 'white',
    resizeMode: 'contain',
    opacity: 0.9
  },

  rewindBtn: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
    tintColor: 'white',
  },
  forwordBtn: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
    tintColor: 'white',
  },
  timeContainerForword: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rewindText: {
    fontSize: 9,
    color: 'white',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  expandBtn: {
    width: 24,
    height: 24,
    tintColor: 'white',
    resizeMode: 'contain',
  },
  thumbContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0, right: 0, top: 0, bottom: 0,
    backgroundColor: 'black',
  },
  controlContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  controlBtnContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },


  // Header styles
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
   },
  headerSafeArea: {
    paddingTop: 10,
  },

  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  backIcon: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
  headerTitle: {
    flex: 1,
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 12,
  },
  headerRight: {
    width: 40,
  },
});

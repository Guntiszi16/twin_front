import {Platform, StyleSheet} from 'react-native';

export const Colors = {
  minimumTrackTintColor: '#ff0000',
  maximumTrackTintColor: 'rgba(150,150,150,0.9)',
  seekThumbColor: '#ffffff',
};
export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
    justifyContent: 'center',
  },
  rowContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: '#303030',
    borderRadius: 10,
    paddingTop: 5,
  },
  iconContainer: {
    alignSelf: 'center',
    position: 'relative',
  },
  playBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    width: '100%',
  },
  durationContainer: {flexDirection: 'row', justifyContent: 'space-between'},
  actionsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '90%',
    marginBottom: 10,
  },
  crossLine: {
    position: 'absolute',
    transform: [{rotate: '-60deg'}],
    top: 15,
    left: -1,
    width: 30,
    height: 1,
    borderBottomColor: '#fff',
    borderBottomWidth: 2,
  },
  volumeControlContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    backgroundColor: '#00000099',
    paddingHorizontal: 16,
    borderRadius: 50,
    ...Platform.select({
      ios: {
        height: 44,
      },
      android: {
        height: 40,
      },
    }),
  },
  volumeSlider: {
    width: '50%',
  },
  playIcon: {height: 30, width: 30, resizeMode: 'contain'},
  controls: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlButton: {},
  contrlButtonContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalVideoContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: 'black',
  },
  vlcModalVideoContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: 'black',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalVideo: {
    width: '100%',
    height: '100%',
  },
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

  playpause: {
    width: 40,
    height: 40,
    tintColor: 'white',
    resizeMode: 'contain',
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

  controlContainer: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 10,
    paddingBottom: 10,
    paddingTop: 10,
    width: '100%',
    justifyContent: 'center',
    minHeight: 120, 
    marginVertical: 10,
  },
});

import {StyleSheet} from 'react-native';

export const Colors = {
  minimumTrackTintColor:'#ff0000',
  maximumTrackTintColor: 'rgba(150,150,150,0.9)',
  seekThumbColor: '#ffffff' 
}
export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'black',
    minHeight:200
  },
  video: {width: '100%', height: 300, backgroundColor: 'black'},
  
 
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
    justifyContent:'center', 
    alignItems:'center'

  }, 
  vlcModalVideoContainer: {
      width: '100%',
      height: '100%',
      backgroundColor: 'black',
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center' 
  }, 
  modalVideo:{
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
  playpauseLoadingView: {
    width: 40,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 20,
  },
  playpauseThumb: {
    width: 55,
    margin: 10,
    height: 55,
    tintColor: 'white',
    resizeMode: 'contain',
    opacity:0.9
   },
  thumbText: {
    color: 'white',
    fontSize: 20,
    padding:10,
    textAlign: 'center',
    fontWeight: 'bold',
    fontStyle: 'italic',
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
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1D1D1D',
  },
  controlContainer:{
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  controlBtnContainer:  {
      flexDirection: 'row',
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
  }
});

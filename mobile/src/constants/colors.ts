export interface ColorsInterface {
  text: {
    black: string;
    white: string;
    green: string;
    lightGreen: string;
    brown: string;
    grey: string;
    lightBlue: string;
  };
  black: string;
  white: string;
  green: string;
  lightGreen: string;
  brown: string;
  grey: string;
  lightBlue: string;
  red: string;
  selectedSlider: string;
  unselectedSlider: string;
  dotStartColor: string;
  dotEndColor: string;
  vidoeThumbBg: string,
}

export const Colors: Record<string, ColorsInterface> = {
  light: {
    text: {
      black: 'black',
      white: 'white',
      green: '#84ad65',
      lightGreen: '#90ee90',
      brown: '#8B4513',
      grey: 'grey',
      lightBlue: '#add9e6',
    },
    black: '#000',
    white: '#fff',
    green: '#84ad65',
    lightGreen: '#90ee90',
    brown: '#8B4513',
    grey: 'grey',
    lightBlue: '#add9e6',
    red: '#FF0000',
    selectedSlider: '#ffffff',
    unselectedSlider: '#378999',
    dotStartColor: '#C4C4C4',
    dotEndColor: '#637D8B',
    vidoeThumbBg: '#1D1D1D',
  },
  dark: {
    text: {
      black: '#000',
      white: '#fff',
      green: '#84ad65',
      lightGreen: '#90ee90',
      brown: '#8b4513',
      grey: 'grey',
      lightBlue: '#add9e6',
    },
    black: '#000',
    white: '#fff',
    green: '#84ad65',
    lightGreen: '#90ee90',
    brown: '#8B4513',
    grey: 'grey',
    lightBlue: '#add9e6',
    red: '#FF0000',
    selectedSlider: '#ffffff',
    unselectedSlider: '#378999',
    dotStartColor: '#C4C4C4',
    dotEndColor: '#637D8B',
    vidoeThumbBg: '#1D1D1D',
 
  },
};

export const defaultPlaceholderTextColor = 'gray';
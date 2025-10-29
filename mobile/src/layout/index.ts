import {Dimensions} from 'react-native';

export interface ILayout {
  width: number;
  height: number;
}

const layout: ILayout = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
};

export default layout;

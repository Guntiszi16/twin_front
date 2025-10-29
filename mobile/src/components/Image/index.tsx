import React, { useState } from 'react';
import {View, Image as ImageView} from 'react-native';
import {AppText} from '../AppText';

interface ImageProps {
  data: any;
  component: any;
  args: any;
  onChange: (component: any, value: any) => void;
}

export const Image = (props: ImageProps) => {
  const {component, args} = props;
  const [imageSize, setImageSize] = useState({ width: '100%', height: 0 });
  const uiArgs = component?.ui_args.mobile ?? {};
  return (
    <View key={component.comp_id}
     onLayout={(event) => {
      const { width } = event.nativeEvent.layout;
      ImageView.getSize(component.src, (imgWidth, imgHeight) => {
        const aspectRatio = imgHeight / imgWidth;
        setImageSize({ width, height: width * aspectRatio });
      });
    }}
    >
      <AppText>{component.label}</AppText>
      <ImageView
        source={{uri: component.src}}
        resizeMode='contain'
        {...imageSize}
        {...uiArgs}
        {...args}
      />
    </View>
  );
};

import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {View} from '@ant-design/react-native';
import {SetStateAction, useContext, useState} from 'react';
import {AppText} from '../AppText';
import React from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';
import {Dot} from './Dot';

interface RangeSliderInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  args?: any;
}

export const RangeSliderInput = (props: RangeSliderInputProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange} = props;
  const {min_val, max_val, step} = component;
  const [sliderParentWidth, setSliderParentWidth] = useState(0);

  const getSizeSlider = (event: {
    nativeEvent: {layout: {width: SetStateAction<number>}};
  }) => {
    setSliderParentWidth(event.nativeEvent.layout.width);
  };

  return (
    <View style={styles.container}>
      <View>
        <AppText>{min_val}</AppText>
      </View>
      <View
        style={{marginRight: 17, marginLeft: 17, flex: 1}}
        onLayout={getSizeSlider}>
        <MultiSlider
          isMarkersSeparated={true}
          values={data[component.comp_id]}
          min={min_val}
          max={max_val}
          allowOverlap={false}
          step={step}
          sliderLength={sliderParentWidth}
          unselectedStyle={{
            height: 4,
            borderRadius: 3,
            backgroundColor: theme.colors.surface,
          }}
          selectedStyle={{
            height: 4,
            borderRadius: 3,
            backgroundColor: theme.colors.primary,
          }}
          customMarkerLeft={e => (
            <Dot
              num={Math.min(Math.max(e.currentValue, min_val), max_val)}
              styles={styles}
            />
          )}
          customMarkerRight={e => (
            <Dot
              num={Math.min(Math.max(e.currentValue, min_val), max_val)}
              styles={styles}
            />
          )}
          onValuesChangeFinish={newValue => {
            const clampedValues = [
              Math.max(newValue[0], min_val),
              Math.min(newValue[1], max_val),
            ];
            onChange(component, clampedValues);
          }}
        />
      </View>
      <View>
        <AppText>{max_val}</AppText>
      </View>
    </View>
  );
};

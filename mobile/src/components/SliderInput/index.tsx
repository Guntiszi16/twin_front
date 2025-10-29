import MultiSlider from '@ptomasroos/react-native-multi-slider';
import {View} from '@ant-design/react-native';
import {useContext, useState} from 'react';
import React from 'react';
import {AppText} from '../AppText';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface RangeSliderInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  args?: any;
}

const Marker = (props: {num: any; styles: any}) => {
  const {theme, fontScale} = useContext(ThemeContext);
  const {num, styles} = props;

  return (
    <View>
      <View style={{ ...styles.markerView, width: fontScale > 1.2 ? 30 * fontScale / 1.2 : 30, height: fontScale > 1.2 ? 30 * fontScale / 1.2 : 30 }}>
        <AppText style={{ color: theme.colors.textPrimary, fontSize: 12 }}>
          {num}
        </AppText>
      </View>
    </View>
  );
};

export const SliderInput = (props: RangeSliderInputProps) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange} = props;
  const {min_val, max_val, step, value, defaultValue} = component;
  const [sliderParentWidth, setSliderParentWidth] = useState(0);

  const getSizeSlider = (event: {
    nativeEvent: {layout: {width: React.SetStateAction<number>}};
  }) => {
    setSliderParentWidth(event.nativeEvent.layout.width);
  };
  const realMax = Math.floor(max_val / step) * step;
  const realMin = Math.floor(min_val / step) * step;

  return (
    <View style={styles.container}>
      <View>
        <AppText>{min_val}</AppText>
      </View>

      <View
        style={{marginLeft: 20, marginRight: 20, flex: 1}}
        onLayout={getSizeSlider}>
        <MultiSlider
          isMarkersSeparated={true}
          values={
            value !== undefined
              ? [value]
              : defaultValue !== undefined
                ? [defaultValue]
                : min_val !== undefined
                  ? [min_val]
                  : [0]
          }
          min={realMin}
          max={realMax}
          allowOverlap
          snapped
          step={step}
          sliderLength={sliderParentWidth}
          customMarkerLeft={e => (
            <Marker num={e.currentValue} styles={styles} />
          )}
          defaultValue={defaultValue ? [defaultValue] : [0]}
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
          onValuesChange={value =>
            onChange(
              component,
              Array.isArray(value) && value.length === 1 ? value[0] : value,
            )
          }
        />
      </View>
      <View>
        <AppText>{realMax}</AppText>
      </View>
    </View>
  );
};

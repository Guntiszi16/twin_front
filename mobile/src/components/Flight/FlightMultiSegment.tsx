import React, {useContext} from 'react';
import {Text, View} from 'react-native';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface FlightMultiSegmentProps {
  departure_date: string;
  price: string;
  layovers: [];
}

const fontSizeForStyle1 = 12;
export const FlightMultiSegment = ({
  component,
  render,
}: {
  component: any;
  render: (c: any, v?: any) => any;
}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const args: FlightMultiSegmentProps = component.args;
  const children = component.children;

  return (
    <View>
      <View>
        <Text allowFontScaling={allowFontScaling}  style={{...styles.font12, ...styles.text, fontSize: fontSizeForStyle1 * fontScale}}>
          {args.departure_date}
        </Text>
      </View>
      {children.map((child: any, index: number) => {
        return (
          <View key={`flight-segment-${index}`}>
            <View style={{/* backgroundColor: '#DADADA' , */ padding: 5}}>
              {render(child)}
            </View>
            {index < children.length - 1 && (
              <View key={`layover-${index}`}>
                <Text
                  allowFontScaling={allowFontScaling} 
                  style={{
                    ...styles.font12,
                    ...styles.text,
                    fontSize: fontSizeForStyle1 * fontScale
                  }}>{`${args.layovers[index]} layover`}</Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

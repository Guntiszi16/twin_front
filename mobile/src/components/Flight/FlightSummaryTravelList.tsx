import {StyleSheet, Text, View} from 'react-native';
import FlightIcon from '@twin-shared/lib/assets/flight.svg';
import React, {useContext} from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface FlightTravelListSummaryProps {
  departure_airport: string;
  arrival_airport: string;
  departure_date: string;
  price: string;
  departure_time: string;
  arrival_time: string;
  next_day: string;
  number_of_stops: string;
}

export const FlightSummaryTravelList = ({component}: {component: any}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const args: FlightTravelListSummaryProps = component.args;
  const fontSizeForStyle1 = StyleSheet.flatten(styles.font14)?.fontSize;
  const fontSizeForStyle2 = StyleSheet.flatten(styles.font12)?.fontSize;
  
  return (
    <View style={{...styles.flexcontainer, justifyContent: 'space-between'}}>
      <View style={styles.flexcontainer}>
        <FlightIcon width={36} height={36} />
        <View>
          <View style={styles.flexRowWithGap}>
            <View style={styles.flexRow}>
              <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize:  fontSizeForStyle1 * fontScale}]}>{`${args.departure_airport}`} </Text>
              <Text allowFontScaling={allowFontScaling} style={styles.icon}> {`▶`}</Text>
              <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize:  fontSizeForStyle1 * fontScale}]}> {`${args.arrival_airport}`} </Text>
            </View>
            <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize:  fontSizeForStyle1 * fontScale}]}>{args.departure_date}</Text>
          </View>
          <View style={styles.flexRow}>
            <Text allowFontScaling={allowFontScaling} style={{...styles.font12, color: theme?.colors.textSecondary, fontSize:  fontSizeForStyle2 * fontScale}}>
              {`${args.departure_time}`}
            </Text>
            <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize:  fontSizeForStyle2 * fontScale}]}>{` - ${args.arrival_time}`}</Text>
            <Text allowFontScaling={allowFontScaling} style={{...styles.font12, fontSize: 10 * fontScale}}>
              {args.next_day}
            </Text>
          </View>
        </View>
      </View>

      <View>
        <Text allowFontScaling={allowFontScaling} style={{...styles.font14, ...styles.textAlign, fontSize:  fontSizeForStyle1 * fontScale}}>
          {args.price}
        </Text>
        <Text
          allowFontScaling={allowFontScaling} 
          style={{
            fontSize: 12 * fontScale,
            color: theme?.colors.textSecondary,
            ...styles.textAlign,
          }}>
          {args.number_of_stops}
        </Text>
      </View>
    </View>
  );
};

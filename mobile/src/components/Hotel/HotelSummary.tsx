import {View, Image, Text, StyleSheet} from 'react-native';
import {TruncateText} from '../../components/TruncateText';
import React, {useContext} from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface HotelSummaryProps {
  photo: string;
  rating: number | string;
  reviews: string;
  price: string;
  price_base: string;
  location: string;
  hotel_name: string;
  highlights: [];
}

export const HotelSummary = ({component}: {component: any}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const args: HotelSummaryProps = component.args;
  
  const fontSizeForStyle1 = StyleSheet.flatten(styles.font14)?.fontSize;
  const fontSizeForStyle2 = StyleSheet.flatten(styles.font12)?.fontSize;

  return (
    <>
      <View>
        <View style={styles.flexRowWithGap}>
          <Image source={{uri: args.photo}} style={styles.photo} />

          <View style={{flexGrow: 1}}>
            <View
              style={{
                ...styles.flexcontainer,
                paddingBottom: 20,
                ...styles.container,
              }}>
              <View>
                <View
                  style={{
                    ...styles.flexcontainer,
                    ...styles.container,
                  }}>
                  <Text allowFontScaling={allowFontScaling}  style={{...styles.rating, fontSize: 12 * fontScale}}>{`${args.rating}`}</Text>
                </View>
                <TruncateText style={{...styles.font12}} text={args.reviews} />
              </View>

              <View style={{maxWidth: 60}}>
                <TruncateText
                  style={{...styles.font14, ...styles.textRight}}
                  text={args.price}
                />
                <TruncateText
                  style={{...styles.font12, ...styles.textRight}}
                  text={args.price_base}
                />
              </View>
            </View>

            <TruncateText
              style={{...styles.font12, ...styles.textLocation}}
              text={args.location}
            />
          </View>
        </View>

        <Text allowFontScaling={allowFontScaling} style={[styles.font14, {fontSize: fontSizeForStyle1 * fontScale}]}>{args.hotel_name}</Text>
        <Text allowFontScaling={allowFontScaling} style={[styles.font12, {fontSize: fontSizeForStyle2 * fontScale}]}>{args.highlights.join(' - ')} </Text>
      </View>
    </>
  );
};

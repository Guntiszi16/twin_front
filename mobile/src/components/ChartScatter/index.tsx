import React, { useContext } from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';
import { CartesianChart, Scatter} from 'victory-native';
import {useFont} from '@shopify/react-native-skia';
import inter from '../../assets/inter-medium.ttf';
import { ThemeContext } from '../../providers';
import useStyles from './styleSheet';

interface ChartScatterProps {
  allargs: any;
}

export const ChartScatter = (props: ChartScatterProps) => {
  const {allargs} = props;
  const uiArgs = allargs?.ui_args?.mobile ?? {};
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext); 
  const styles = useStyles(theme); 

  const font = useFont(inter, uiArgs?.axisOptions?.fontSize ?? 12);
  const chartHeight = Dimensions.get('window').height * 0.4;
  const fontSizeYLabel = StyleSheet.flatten(styles.yLabel)?.fontSize
  const fontSizeXLabel = StyleSheet.flatten(styles.xLabel)?.fontSize
  const fontSizeChartTitle = StyleSheet.flatten(styles.chartTitle)?.fontSize

  const rednerOuterXLabel = () => {
    return <Text allowFontScaling={allowFontScaling} style={[styles.xLabel, {fontSize: fontSizeXLabel * fontScale}]}>{allargs.x_label}</Text>;
  };
  const rednerOuterYLabel = () => {
    return (
      <View style={styles.yLabelContainer}>
        <Text allowFontScaling={allowFontScaling} style={[styles.yLabel, {width: chartHeight, fontSize: fontSizeYLabel * fontScale}]}>
          {allargs.y_label}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.chartContainer}>
      <Text
        allowFontScaling={allowFontScaling} 
        style={[styles.chartTitle, {fontSize: fontSizeChartTitle * fontScale}]}>
        {allargs.title}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          paddingTop: 10,
          paddingRight: 10,
          marginLeft: allargs.y_label ? 25 : 0,
        }}>
        <View style={{width: '100%', height: chartHeight}}>
          {allargs?.data && (
            <CartesianChart
              xKey="x"
              padding={uiArgs?.padding}
              yKeys={['y']}
              domainPadding={uiArgs?.domainPadding ?? 20}               
              domain={uiArgs?.domain}
              axisOptions={{
                font: font,
                ...uiArgs?.axisOptions,
              }}
              data={allargs?.data}>
              {({ points, chartBounds }) => <Scatter
                {...uiArgs}
                points={points.y}
                animate={{ type: 'spring' }}
                color={uiArgs?.color ?? theme.colors.primary} 
                shape={uiArgs?.shape ?? 'circle'}   
                opacity={uiArgs?.opacity ?? 1} 
               />  
              }
            </CartesianChart>
          )}
        </View>
      </View>
      {rednerOuterXLabel()}
      {allargs?.y_label && rednerOuterYLabel()}
    </View>
  );
};
 
import React, { useContext } from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';
import {Bar, CartesianChart} from 'victory-native';
import {  useFont} from '@shopify/react-native-skia';
import inter from '../../assets/inter-medium.ttf';
import useStyles from './styleSheet';
import { ThemeContext } from '../../providers';

interface ChartBarProps {
  allargs: any;
}

export const ChartBar = (props: ChartBarProps) => {
  const {allargs} = props;
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext); 
  const styles = useStyles(theme); 
  const uiArgs = allargs?.ui_args?.mobile ?? {};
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


  function getMaxY(data) {
    return Math.max(...data.map(item => item.y));
  }

  function getMaxX(data) {
    return Math.max(...data.map(item => item.x));
  }
   
   
  return (
    <View style={styles.chartContainer}>
    <Text
      allowFontScaling={allowFontScaling}
      style={[styles.chartTitle, {fontSize:  fontSizeChartTitle * fontScale}]}>
      {allargs?.title}
      </Text>
    
      <View
        style={{flexDirection: 'row', paddingTop:10,paddingRight:10 ,marginLeft: allargs?.y_label ? 25 : 0}}>
        <View style={{width: '100%', height: chartHeight}}>
          <CartesianChart
            xKey="x"
            padding={uiArgs?.padding}
            yKeys={['y']}
            domainPadding={uiArgs?.domainPadding ?? {
              top: 30,
              right: 50,
              left: 50,
            }}
            domain={uiArgs?.domain}    
            axisOptions={{
              font: font,
               ...uiArgs?.axisOptions  
            }} 

            data={allargs?.data}>
            {({ points, chartBounds }) => {
              return (
                <Bar
                  {...uiArgs}
                  barCount={points.y.length} 
                  chartBounds={chartBounds}
                  points={points.y}   
                  color={uiArgs?.color ?? theme.colors.primary} 
                    labels={uiArgs?.labels ?
                    {
                      font,
                      ...uiArgs?.labels,
                    } : {}
                  }
                > 
                </Bar>
              );
            }}
          </CartesianChart>
        </View>
      </View>
      {rednerOuterXLabel()}
      {allargs.y_label && rednerOuterYLabel()}
    </View>
  );
};
 

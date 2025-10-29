import { useFont } from '@shopify/react-native-skia';
import React, { useContext } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { CartesianChart, Line, Scatter } from 'victory-native';
import inter from '../../assets/inter-medium.ttf';
import { ThemeContext } from '../../providers';
import useStyles from './styleSheet';

interface ChartLineProps {
  allargs: any;
}

export const ChartLine = (props: ChartLineProps) => {
  const { allargs } = props;
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  
  const uiArgs = allargs?.ui_args?.mobile ?? {};
  const font = useFont(inter, uiArgs?.axisOptions?.fontSize ?? 12);
  const chartHeight = Dimensions.get('window').height * 0.4;
  const fontSizeYLabel = StyleSheet.flatten(styles.yLabel)?.fontSize
  const fontSizeXLabel = StyleSheet.flatten(styles.xLabel)?.fontSize
  const fontSizeChartTitle = StyleSheet.flatten(styles.chartTitle)?.fontSize

  const rednerOuterXLabel = () => {
    return <Text style={[styles.xLabel, {fontSize: fontSizeXLabel * fontScale}]}>{allargs?.x_label}</Text>;
  };
  const rednerOuterYLabel = () => {
    return (
      <View style={styles.yLabelContainer}>
        <Text allowFontScaling={allowFontScaling} style={[styles.yLabel, {width: chartHeight}, {fontSize: fontSizeYLabel * fontScale}]}>
          {allargs?.y_label}
        </Text>
      </View>
    );
  };
  
  return (
    <View style={styles.chartContainer}>
      <Text
        allowFontScaling={allowFontScaling}
        style={[styles.chartTitle, {fontSize: fontSizeChartTitle * fontScale}]}>
        {allargs?.title}
      </Text> 

      <View
        style={{flexDirection: 'row', paddingTop:10,paddingRight:10 ,marginLeft: allargs?.y_label ? 25 : 0}}>
        <View style={{width: '100%', height: chartHeight}}>
          <CartesianChart
            xKey="x"
            padding={uiArgs?.padding}
            yKeys={['y']}
            domainPadding={uiArgs?.domainPadding}
            domain={uiArgs?.domain}
            axisOptions={{
              font: font,
              // lineColor: viewData?.axisOptions?.lineColor ?? (isDark ? '#71717a' : '#d4d4d8'),
              // labelColor: viewData?.axisOptions?.labelColor ?? 'black',
              // labelOffset: { x: 0, y: 25 },
              // labelOffset: { x: xLabelOffset, y: yLabelOffset }, 
              // tickCount: viewData?.axisOptions?.tickCount ? viewData?.axisOptions?.tickCount : { x: 5, y: 5 },
              ...uiArgs?.axisOptions 
            }}
            data={allargs?.data ?? []}>
            {({points}) => {
              return (<>
                <Line
                  {...uiArgs}
                  curveType={uiArgs?.curveType}
                  connectMissingData={uiArgs?.connectMissingData}
                  points={points.y}
                  animate={uiArgs?.animate ?? { type: 'timing', duration: 300 }} 
                  color={uiArgs?.color ?? theme.colors.primary}
                  strokeWidth={uiArgs?.strokeWidth ?? 3}
                  strokeJoin={uiArgs?.strokeJoin}
                  strokeCap={uiArgs?.strokeCap}
                  blendMode={uiArgs?.blendMode}
                  strokeMiter={uiArgs?.strokeMiter}
                  opacity={uiArgs?.opacity}
                  antiAlias={uiArgs?.antiAlias}   
                /> 
                </>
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
 
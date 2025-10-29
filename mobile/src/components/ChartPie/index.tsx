import {
  Canvas,
  Circle, 
  vec
} from '@shopify/react-native-skia';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { 
  Dimensions,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Pie, PolarChart } from 'victory-native';
import { ThemeContext } from '../../providers'; 
import useStyles from './styleSheet';
import { defaultFontSize } from '../../utility';
 
interface ChartBarProps {
  allargs: any;
}
 
export const ChartPie = (props: ChartBarProps) => {
  const { allargs } = props;
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext); 
  const styles = useStyles(theme);  
  const [data, setData] = useState([]);  
  const fontSizeChartTitle = StyleSheet.flatten(styles.chartTitle)?.fontSize
  
  useEffect(() => {
    const getColorByIndex = (index: number) => {
      if (theme?.colorList?.length>0) {
        const normalizedIndex = index % theme?.colorList?.length; 
        return  theme.colorList[normalizedIndex] ;
    
      } else {
        return theme.colors.primary; 
      }
    };
    
    const pieData = allargs?.data && allargs?.data.length >0 && allargs?.data.map((element, index) => {
      // Create a shallow copy of the element to avoid mutating the original object
      const item = { ...element }; 
      // Assign a color if not present
      if (!item.color) {
        item.color = getColorByIndex(index);
       } else {
        // console.log('Color already exists:', item);
      } 
      return item;
    });
  
    setData(pieData);
  }, [allargs, theme?.colorList]); 
   
 
  const uiArgs = allargs?.ui_args?.mobile ?? {};
  
  const calculateMargins = (startAngle: number, circleSweepDegrees: number, radius: number) => {
    startAngle = (startAngle % 360 + 360) % 360;
    if (startAngle >= 0 && circleSweepDegrees <= 180 && ((startAngle + circleSweepDegrees) <= 180)) {
      //This is bottom Half
      return { topMargin: -radius / 2,bottomMargin: 0}; 
    }
    if (startAngle >= 180 && circleSweepDegrees <= 180 && ((startAngle + circleSweepDegrees) <= 360)) {
      //This is top Half
       return { topMargin: 0, bottomMargin:-radius / 2};  
    } 
    // Default case for any other scenario
    return { topMargin: 0, bottomMargin: 0 }; 
   }
 
   
  const { topMargin, bottomMargin} = calculateMargins(
    uiArgs?.startAngle ?? 0,
    uiArgs?.circleSweepDegrees ?? 360,
    Dimensions.get('window').width * 0.8 
  );
   

  return (
    <View style={styles.chartContainer}>
   <Text
      allowFontScaling={allowFontScaling}
      style={[styles.chartTitle, {fontSize: fontSizeChartTitle * fontScale}]}>
        {allargs?.title}
      </Text>   
       
      <View
          style={[
            styles.pieContainer,
              {marginTop:topMargin, marginBottom:bottomMargin},
           ]}
      >
      <PolarChart
      data={data}
      labelKey={"label"}
      valueKey={"value"}
      colorKey={"color"}
        >
          <Pie.Chart 
            {...uiArgs}
            innerRadius={uiArgs?.innerRadius ? uiArgs?.innerRadius : 0}
            circleSweepDegrees={uiArgs?.circleSweepDegrees ? uiArgs?.circleSweepDegrees : 360}
            startAngle={uiArgs?.startAngle ? uiArgs?.startAngle : 0}  
          >
        {() => {
          return (
            <>
              <Pie.Slice />
              <Pie.SliceAngularInset 
                angularInset={{
                  angularStrokeWidth: uiArgs?.angularStrokeWidth ? uiArgs?.angularStrokeWidth :0,
                  angularStrokeColor: 'white',
                }}  
              />
            </>
          );
        }}
        </Pie.Chart>
        </PolarChart>
      </View>
      {!uiArgs?.showLegend && (
        <View style={styles.legend}>
          {data && data.length>0 && data?.map((d, i) => (
            <View key={i} style={styles.legendItemContainer}>
              <Canvas style={styles.legendItemCanvas}>
                <Circle
                  c={vec(
                    styles.legendItemCanvas.height / 2,
                    styles.legendItemCanvas.height / 2,
                  )}
                  r={styles.legendItemCanvas.height / 2 - 1} // - 1 to prevent clipping
                  color={d?.color}
                />
              </Canvas>
              <Text allowFontScaling={allowFontScaling} style={{color:'black', fontSize: defaultFontSize * fontScale}}>{d?.label}</Text>
            </View>
          ))}
        </View>
      )} 
    </View>
  );
};

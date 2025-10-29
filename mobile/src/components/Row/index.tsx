import { View } from '@ant-design/react-native';
import React, { useMemo } from 'react';
import { DimensionValue, } from 'react-native';
import styles from './styleSheet';

const mappedJustifyContent = (val: string) => {
  if (val === 'right') {
    return 'flex-end';
  }
  if (val === 'left') {
    return 'flex-start';
  }
  return val;
};

export const Row = ({
  component,
  render,
}: {
  component: any;
  render: (c: any) => any;
}) => {
  const backgroundColor = component?.backgroundColor || 'transparent';
  const justifyContent = mappedJustifyContent(component?.justifyContent);
  const childrenFlex: Array<number> = component?.children_flex;
  const childrenFlexWrap: Array<number> = component?.children_wrap;
  
  const totalFlex = useMemo(
    () => (childrenFlex ?? []).reduce((acc, curr) => acc + curr, 0),
    [childrenFlex],
  );
  const uiArgs = component.ui_args?.mobile ?? {};

  const getFlexWidth = (index: number): DimensionValue => {
    if (totalFlex === 0 && index === 0) {
      return '100%';
    } else {
      return `${(childrenFlex[index] / totalFlex) * 100}%`;
    }
  };

  return (
    <View key={component.comp_id} style={styles.container}>
      <View
        style={{
          ...styles.subView,
          ...uiArgs,
          backgroundColor,
          justifyContent,
          flexWrap: childrenFlexWrap? 'wrap' :'nowrap',
          flex:1
        }}>
        {component.children.map((child: any, index: number) => (
          <View
            key={`${child.comp_id || index}`}
            style={!childrenFlexWrap ? (
              totalFlex
                ? {width: getFlexWidth(index), flex: totalFlex == 0 ? 1 : 0,                                      
}
                : (justifyContent === 'none' || component?.children_flex?.[index]) ? {
                  // Flex only set if children_flex or justifyContent === 'none' otherwise will set as wrap
                    flex:
                      justifyContent === 'none'
                        ? 1
                        : component?.children_flex?.[index] ?? 1,
                  }:{  
                    // flex:1
                  }
            ) : ({ 
               width:(childrenFlexWrap[index]*100 +'%') as DimensionValue,
            })
            }>
            {render(child)}
          </View>
        ))}
      </View>
    </View>
  );
};
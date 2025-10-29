import {View} from '@ant-design/react-native';
import {Image, Pressable,TouchableOpacity} from 'react-native';
import {useContext, useState} from 'react';
import {ArrowUpSvg} from '../../assets/svg/arrow-up';
import {ArrowDownSvg} from '../../assets/svg/arrow-down';
import React from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';
export const Dropdown = ({
  component,
  render,
  ...props
}: {
  component: any;
  render: (c: any) => any;
}) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const header = component?.header;
  const content = component?.content;

  if (!header || !content) return <></>;
  const [expanded, setExpanded] = useState(component.default_expanded || false);

  const onClicked = () =>  setExpanded(!expanded);
  
  return (
    <View style={[styles.container, {flex: 1, margin:0}]}>
      <Pressable onPress={onClicked}>
        <View style={{padding:0, marginTop:14, marginLeft:5,marginRight:3}}>
          {expanded ? (
            <Image  
              resizeMode='contain'
              style={{
                  width:8, height:8,
                  tintColor:theme.colors.textPrimary
              }}  
              source={require('@twin-shared/lib/assets/icons/down.png')}/> 
 
          ) : (
             <Image 
                resizeMode='contain'
                style={{ 
                  width:8, height:8,
                  tintColor:theme.colors.textPrimary
                }} 
                source={require('@twin-shared/lib/assets/icons/up_arrow.png')}/> 
          )}
        </View>
      </Pressable>
      <View style={{flex: 1}}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
             setExpanded(!expanded)
          }}
          style={{ paddingBottom:5,paddingTop:5}}
        >
          {render(header)}
        </TouchableOpacity>
        <View>
        {expanded && content &&  
          render(content)
        }
        </View>
      </View>
    </View>
  );
};

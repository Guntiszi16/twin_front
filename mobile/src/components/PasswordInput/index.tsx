import React, {useContext} from 'react';
import useStyles from './styleSheet';
import {Platform, View} from 'react-native';
import {Flex, InputItem, Icon as AntIcons} from '@ant-design/react-native';
import Icon from 'react-native-vector-icons/Octicons';
import {ThemeContext} from '../../providers';
import { defaultInputFieldFontSize, defaultInputFieldMinHeight } from '../../utility';

interface PasswordInputProp {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  onExtraClick?: () => void;
  extra?: any;
}
export const PasswordInput = (props: PasswordInputProp) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, onChange, onExtraClick, extra, ...rest} = props;
  const backgroundColor = component?.backgroundColor || theme.colors.background;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const [showPassword, setShowPassword] = React.useState<any>({});
  const grayColor = 'gray';

  return (
    <View style={[styles.container, {backgroundColor}]}>
      <Flex>
        <Flex.Item>
          <InputItem
            type={showPassword[component.comp_id] ? 'text' : 'password'}
            value={data[component.comp_id]}
            onChange={(value: any) => onChange(component, value)}
            placeholder={component.placeholder}
            placeholderTextColor={grayColor}
            last
            {...rest}
            style={{color: textColor, fontSize: defaultInputFieldFontSize * fontScale}}
            styles={{
              input: {minHeight: defaultInputFieldMinHeight * fontScale}
            }}
            allowFontScaling={allowFontScaling}
          />
        </Flex.Item>
        <Flex.Item
          style={{flex: 0, marginRight: 8}}
          onPress={() => {
            setShowPassword((prev: any) => ({
              ...prev,
              [component.comp_id]: !prev[component.comp_id],
            }));
            onChange(component, data[component.comp_id]);
          }}>
          {Platform.OS == 'ios' ? (
            <AntIcons
              color={grayColor}
              name={showPassword[component.comp_id] ? 'eye' : 'eye-invisible'}
            />
          ) : (
            <Icon
              color={grayColor}
              name={showPassword[component.comp_id] ? 'eye' : 'eye-closed'}
            />
          )}
        </Flex.Item>
        <Flex.Item style={styles.extraInfo} onPress={onExtraClick}>
          {extra}
        </Flex.Item>
      </Flex>
    </View>
  );
};

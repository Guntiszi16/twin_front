import { DatePicker, Flex, InputItem } from '@ant-design/react-native';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useRef } from 'react';
import { Pressable, Text, View } from 'react-native';
import useStyles from './styleSheet';
import { ThemeContext } from '../../providers';
import { defaultFontSizeForPicker, defaultInputFieldFontSize, defaultInputFieldMinHeight, getDateFormat, getMinMaxDateFromRules } from '../../utility';
import { defaultPlaceholderTextColor } from '../../constants/colors';

interface DateInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
  onChangeText:  (component: any, value: any) => void;
}

export const DateInput = (props: DateInputProps) => {
  const { theme, allowFontScaling, fontScale } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const { data, component, onChange, onChangeText,...rest } = props;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const backgroundColor = component?.backgroundColor || theme.colors.background;
  const scaledFontSize = useMemo(() => defaultFontSizeForPicker / fontScale, [fontScale])

  const format = getDateFormat(component.granularity);

  const { minDate, maxDate } = getMinMaxDateFromRules(component.validation_rules);
  const dateRef = useRef<any>();

  const FORMAT_FOR_BE = 'YYYY-MM-DD';

  useEffect(() => {
    if (data[component.comp_id]) {
      onChangeText && onChangeText(component, moment(data[component.comp_id]).format(FORMAT_FOR_BE));
    }
  }, []);

  return (
    <View>
      <View key={component.comp_id} style={[styles.container, { backgroundColor }]}>
        <Flex.Item>
          <Pressable
            style={{
            }}
            onPress={() => dateRef.current?.open()}>
            <InputItem
              textAlign="right"
              style={[
                styles.inputStyle,
                data[component.comp_id]
                  ? { color: textColor }
                  : { color: theme.colors.textSecondary },
                { fontSize: defaultInputFieldFontSize * fontScale }
              ]}
              editable={false}
              type={'text'}
              last={true}
              value={
                data[component.comp_id]
                  ? moment(data[component.comp_id]).format(format)
                  : ''
              }
              styles={{
                input: { minHeight: defaultInputFieldMinHeight * fontScale },
                container: { overflow: 'hidden' }
              }}
              defaultValue={component.default_value}
              placeholderTextColor={defaultPlaceholderTextColor}
              placeholder={component.placeholder}
              allowFontScaling={allowFontScaling}
              onPress={() => dateRef.current?.open()}></InputItem>
          </Pressable>
          <DatePicker
            ref={dateRef}
            precision={component.granularity}
            value={moment(data[component.comp_id]).utc()}
            minDate={minDate ? minDate.toDate() : undefined}
            maxDate={maxDate ? maxDate.toDate() : undefined}
            onChange={(value: any) => onChange(component, moment(value).format(FORMAT_FOR_BE))}
            format={format}
            itemStyle={{ color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale }}
            style={{ backgroundColor: theme.colors.background }}
            styles={{
              header: styles.header,
              okText: theme.isDark ? { color: theme.colors.textPrimary } : {},
              dismissText: theme.isDark ? { color: theme.colors.textPrimary } : {},
              actionText: { fontSize: defaultFontSizeForPicker * fontScale },
            }}
            {...rest}
          />
        </Flex.Item>
      </View>
    </View>
  );
};

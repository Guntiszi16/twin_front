import { DatePicker, Flex, InputItem } from '@ant-design/react-native';
import moment from 'moment';
import React, { useContext, useMemo, useRef } from 'react';
import { Pressable, View } from 'react-native';
import { ThemeContext } from '../../providers';
import useStyles from './styleSheet';
import { defaultFontSizeForPicker, defaultInputFieldFontSize, defaultInputFieldMinHeight, getDateFormat, getMinMaxDateFromRules } from '../../utility';
import { defaultPlaceholderTextColor } from '../../constants/colors';

interface DateRangeInputProps {
  data: any;
  component: any;
  onChange: (component: any, value: any) => void;
}

export const DateRangeInput = (props: DateRangeInputProps) => {
  const { theme, allowFontScaling, fontScale } = useContext(ThemeContext);
  const styles = useStyles(theme);
  const { data, component, onChange, ...rest } = props;
  const fromRef = useRef<any>();
  const toRef = useRef<any>();
  const textColor = component?.textColor || theme.colors.textPrimary;

  const format = getDateFormat(component.granularity);
  const {minDate, maxDate} = getMinMaxDateFromRules(component.validation_rules);
  return (
    <Flex
      direction="row"
      key={component.comp_id}
      align="center"
      justify="between"
      style={styles.container}>
      <Flex.Item>
        <Pressable onPress={() => fromRef.current?.open()}>
          <InputItem
            editable={false}
            style={[
              styles.inputStyle,
              (data[component.comp_id] && data[component.comp_id].length > 0 && data[component.comp_id][0])
                ? { color: textColor }
                : { color: theme.colors.textSecondary },
              {fontSize: defaultInputFieldFontSize * fontScale}
            ]}
            type={'text'}
            styles={{
              input: {minHeight: defaultInputFieldMinHeight * fontScale },
              container: {overflow: 'hidden'}
            }}
            last={true}
            value={(data[component.comp_id]?.length &&  data[component.comp_id][0]) ?? component.placeholder}
            placeholderTextColor={defaultPlaceholderTextColor}
            onPress={() => fromRef.current?.open()}
            allowFontScaling={allowFontScaling}
          />
        </Pressable>
        <DatePicker
          ref={fromRef}
          precision={component.granularity}
          value={data[component.comp_id]?.length && moment(data[component.comp_id][0],format).utc()}
          minDate={minDate ? minDate.toDate() : undefined}
          maxDate={ maxDate ? maxDate.toDate() : undefined}  
          onChange={(value: any) => {
            const currentData = data[component.comp_id] || []; // Fallback to an empty array
            const [_, to] = currentData;
            const date = moment(value).format(format);
            if (to && Date.parse(date) <= Date.parse(to)) {
              onChange(component, [date, to]);
            } else if (to) {
              onChange(component, [to, to]);
            } else {
              // Handle case where `to` is undefined or invalid
              onChange(component, [date, date]);
            }
          }}

          format={format}
          itemStyle={{ color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale}}
          style={{ backgroundColor: theme.colors.background }}
          styles={{
            actionText: { fontSize: defaultFontSizeForPicker * fontScale },
          }}
          {...rest}
          defaultValue={
            component.default_value?.length
              ? component.default_value[0]
              : undefined
          }
        />
      </Flex.Item>
      <View
        style={{
          borderColor: theme.colors.textSecondary,
          borderWidth: 1,
          height: 20,
        }}
      />
      <Flex.Item>
        <Pressable onPress={() => toRef.current?.open()}>
          <InputItem
            style={[
              styles.pressableItem,
              data[component.comp_id]?.length &&data[component.comp_id][0]
                ? {color: textColor}
                : {color: theme.colors.textSecondary},
              {fontSize: defaultInputFieldFontSize * fontScale}
            ]}
            editable={false}
            styles={{
              input: {minHeight: defaultInputFieldMinHeight * fontScale},
              container: {overflow: 'hidden'}
            }}
            type={'text'}
            last={true}
            value={data[component.comp_id]?.length > 1 && data[component.comp_id][1]}
            placeholderTextColor={defaultPlaceholderTextColor}
            onPress={() => toRef.current?.open()}
            allowFontScaling={allowFontScaling}
          />
        </Pressable>
        <DatePicker
          ref={toRef}
          precision={component.granularity}
          minDate={minDate ? minDate.toDate() : undefined}
          maxDate={maxDate ? maxDate.toDate() : undefined} 
          value={
            data[component.comp_id]?.length > 1
              ? moment(data[component.comp_id][1],format).utc()
              : undefined
          }
          onChange={(value: any) => {
            const currentData = data[component.comp_id] || []; // Fallback to an empty array
            const [from, _] = currentData.length > 1 ? currentData : [undefined, undefined];

            const date = moment(value).format(format);

            if (from && Date.parse(from) <= Date.parse(date)) {
              onChange(component, [from, date]);
            } else if (from) {
              onChange(component, [from, from]);
            } else {
              // Handle case where `from` is undefined
              onChange(component, [date, date]);
            }
          }}
          format={format}
          itemStyle={{ color: theme.colors.textPrimary, fontSize: defaultFontSizeForPicker * fontScale }}
          style={{ backgroundColor: theme.colors.background }}
          styles={{
            actionText: { fontSize: defaultFontSizeForPicker * fontScale },
          }}
          {...rest}
          defaultValue={component.default_value?.length >2 &&component.default_value[2]}
        />
      </Flex.Item>
    </Flex>
  );
};

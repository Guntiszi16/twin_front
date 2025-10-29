import {View, Icon, InputItem, Button} from '@ant-design/react-native';
import {TouchableOpacity, Modal, FlatList, Pressable, Dimensions, SafeAreaView, Text} from 'react-native';
import {
  ReactElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import React from 'react';
import {AppText} from '../AppText';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';
import { defaultInputFieldFontSize } from '../../utility';

interface SelectInputProps {
  data: any;
  component: any;
  allowMultiSelect: boolean;
  onChange: (component: any, value: any) => void;
}

export const SelectInput = (props: SelectInputProps) => {
  const {theme, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const {data, component, allowMultiSelect = false, onChange} = props;
  const dropdownButtonRef = useRef<any>();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState<Array<any>>([]);
  const [dropdownTop, setDropdownTop] = useState(0);
  const [dropdownWidth, setDropdownWidth] = useState(0);
  const [dropdownMaxHeight, setDropdownMaxHeight] = useState(0);
  const [dropdownX, setDropdownX] = useState(0);
  const textColor = component?.textColor || theme.colors.textPrimary;
  const backgroundColor = component?.backgroundColor || theme.colors.background;
  const grayColor = 'gray';
  const [dropdownDirection, setDropdownDirection] = useState<'down' | 'up'>(
    'down',
  );
  const { height: screenHeight } = Dimensions.get('window');
  const ITEM_HEIGHT = 40;

  const value = useMemo(() => {
    const rawValue = data[component.comp_id];
    return rawValue
    ? (Array.isArray(rawValue) ? rawValue : [rawValue])
    : [];
  }, [data, component.comp_id]);

  useEffect(() => {
    if (!component?.options) return;

    const selectedItems = component.options.filter((a: { value: any }) =>
      (value ?? []).includes(a.value),
    );

    setSelected(prev => {
      const isSame =
        prev.length === selectedItems.length &&
        prev.every((p, i) => p.value === selectedItems[i].value);
      return isSame ? prev : selectedItems;
    });
  }, [value, component.options]);

  const toggleDropdown = (): void => {
    visible ? setVisible(false) : openDropdown();
  };

  const openDropdown = useCallback((): void => {
    //@ts-ignore
    dropdownButtonRef.current.measure((_fx, _fy, _w, h, _px, py) => {
      const spaceBelow = screenHeight - (py + h); // Space below the button
      const spaceAbove = py; // Space above the button
      const dropdownHeight = component.options.length * ITEM_HEIGHT; // Fixed height for each item
  
      // Determine if dropdown should open above or below and calculate maxHeight
      if (spaceBelow >= dropdownHeight) {
        // Open below with enough space
        setDropdownTop(py + h);
        setDropdownMaxHeight(dropdownHeight);
      } else if (spaceAbove >= dropdownHeight) {
        // Open above with enough space
        setDropdownTop(py - dropdownHeight);
        setDropdownMaxHeight(dropdownHeight);
      } else if (spaceBelow > spaceAbove) {
        // Open below, but limit height
        setDropdownTop(py + h);
        setDropdownMaxHeight(spaceBelow - 20); // Add padding for safe area
      } else {
        // Open above, but limit height
        setDropdownTop(py - spaceAbove + 20); // Add padding for safe area
        setDropdownMaxHeight(spaceAbove - 20);
      }
      setDropdownWidth(_w); // Align width with button
      setDropdownX(_px); // Align horizontally
      setVisible(true);
  });
  }, []);

  const onItemPress = (item: any): void => {
    if (
      allowMultiSelect &&
      selected.findIndex(a => a.value === item.value) !== -1
    ) {
      return;
    }
    const values = [...selected.map((a: any) => a.value), item.value];
    allowMultiSelect
      ? setSelected((prev: any) => [...prev, item])
      : setSelected([item]);
    onChange(component, allowMultiSelect ? values : item.value);
    if (!allowMultiSelect) {
      setVisible(false);
    }

    setTimeout(() => {
      //@ts-ignore
      dropdownButtonRef.current.measure((_fx, _fy, _w, h, _px, py) => {
        setDropdownTop(py + h);
      });
    }, 10);
  };

  const renderItem = ({item}: any): ReactElement<any, any> => (
    <TouchableOpacity style={styles.item} onPress={() => onItemPress(item)}>
      <AppText
        style={{
          color: theme.colors.textPrimary,
        }}>
        {item.label}
      </AppText>
    </TouchableOpacity>
  );

  const removeItem = (value: any) =>
    setSelected((prev: any) => prev.filter((a: any) => a.value != value));

  const renderDropdown = (): ReactElement<any, any> => {
    return (
      <Modal
        visible={visible}
        animationType="fade"
        transparent
        onRequestClose={() => setVisible(false)}>
        <TouchableOpacity
          style={[styles.overlay]}
          onPress={() => setVisible(false)}>
          <View
            style={[
              styles.dropdown,
              {
                position: 'absolute',
                top: dropdownTop,
                left: dropdownX,
                width: dropdownWidth,
                maxHeight: dropdownMaxHeight || 'auto',
                fontSize: defaultInputFieldFontSize * fontScale
              }
            ]}>
            <FlatList
              data={component.options}
              renderItem={renderItem}
              keyExtractor={(item, index) => index.toString()}
              style={{flexGrow: 0}}
            />
          </View>
          <SafeAreaView/>
        </TouchableOpacity>
      </Modal>
    );
  };

  if (allowMultiSelect) {
    if (selected.length > 0) {
      return (
        <Pressable
          ref={dropdownButtonRef}
          style={[styles.button, {opacity: 1, backgroundColor}]}
          onPress={toggleDropdown}>
          {renderDropdown()}
          <View style={styles.pressableView}>
            {selected.map((item: any) => (
              <Button
                key={`selected-${item.value}`}
                size="small"
                type={'ghost'}
                style={styles.pressableButton}>
                <AppText style={styles.pressableText}>{item.label}</AppText>
                <Icon
                  name="close"
                  size={15}
                  color={grayColor}
                  onPress={() => removeItem(item.value)}
                />
              </Button>
            ))}
          </View>
          <Icon
            name="arrow-down"
            color={grayColor}
            style={styles.icon}
            onPress={toggleDropdown}
          />
        </Pressable>
      );
    }

    return (<>
    <Text>SELECT</Text>
      <TouchableOpacity
        activeOpacity={1}
        ref={dropdownButtonRef}
        style={[styles.button, {backgroundColor}]}
        onPress={toggleDropdown}>
        {renderDropdown()}
        <AppText
            onPress={toggleDropdown}
            style={{
              ...styles.touchableView,
              color: theme.colors.textPrimary,
              textAlign: 'right', 
             }} 
          >
        {component.placeholder}</AppText>
        <Icon name="arrow-down" color={grayColor} style={styles.icon} />
      </TouchableOpacity>
      </>
    );
  }

  if (!allowMultiSelect) {
    return (
      <TouchableOpacity
        activeOpacity={1}
        ref={dropdownButtonRef}
        style={[styles.button, {backgroundColor}]}
        onPress={toggleDropdown}>
        {renderDropdown()}
        <View style={[styles.buttonText, {color: textColor} ]}>
          <AppText
            onPress={toggleDropdown}
            style={{
              color: theme.colors.textPrimary,
              textAlign: 'right',
              paddingRight: 0,
              paddingLeft: 0,
            }}
          >
            {(selected.length > 0 && selected[0].label) ||
              component.placeholder}
          </AppText>
        </View>
        <Icon name="arrow-down" color={grayColor} style={styles.icon} />
      </TouchableOpacity>
    );
  }
};

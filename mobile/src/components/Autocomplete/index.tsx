import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  AutocompleteDropdown,
  AutocompleteDropdownRef,
} from 'react-native-autocomplete-dropdown'; // Make sure this is the correct import for your Autocomplete component
import {ThemeContext} from '../../providers';
import { defaultPlaceholderTextColor } from '../../constants/colors';
import { defaultFontSize, defaultInputFieldFontSize } from '../../utility';
import { Platform } from 'react-native';

interface AutocompleteProps {
  component: any;
  data: any;
  message: any;
  onChange: (component: any, value: any) => void;
  sendUiComponentQuery: (
    messageId: any,
    componentId: any,
    action: any,
    query: any,
    category: any,
  ) => Promise<any>;
}

export const Autocomplete: React.FC<AutocompleteProps> = ({
  component,
  data,
  onChange,
  message,
  sendUiComponentQuery,
}) => {
  const {theme, allowFontScaling, fontScale} = useContext(ThemeContext);
  const backgroundColor = component?.backgroundColor || theme.colors.background;
  const textColor = component?.textColor || theme.colors.textPrimary;
  const [autoCompleteData, setAutoCompleteData] = useState(() =>
    component.options.map((option: any, index: number) => ({
      id: option.value || index,
      title: option.label ? option.label : option?.value ? option?.value : '',
    })),
  );
  const dropdownController = useRef<AutocompleteDropdownRef | undefined>();
  const [loading, setLoading] = useState(false);
  const [inputText, setInputText] = useState(data[component.comp_id] || '');
  const [initialValue, setInitialValue] = useState<any>();
  useEffect(() => {
    if (
      data[component.comp_id] !== null &&
      component.options.findIndex(
        (a: {value: any}) => a.value === data[component.comp_id],
      ) === -1
    ) {
      sendUiComponentQuery(
        message.messageId,
        component.comp_id,
        component.search_action,
        data[component.comp_id],
        component.search_category,
      ).then(data => {
        setAutoCompleteData(
          data.map((option: any, index: number) => ({
            id: option.value || index,
            title: option.label
              ? option.label
              : option?.value
                ? option?.value
                : '',
          })),
        );
      });
    } else {
      setAutoCompleteData(
        component.options.map((option: any, index: number) => ({
          id: option.value || index,
          title: option.label
            ? option.label
            : option?.value
              ? option?.value
              : '',
        })),
      );
    }

    setInitialValue({id: data[component.comp_id]});
  }, []);

  let searchQueryTimeout: any = null;
  const onAutoComplete = useCallback(
    (component: any, query: any) => {
      if (searchQueryTimeout) {
        clearTimeout(searchQueryTimeout);
      }
      try {
        searchQueryTimeout = setTimeout(async () => {
          setLoading(true);
          const result = await sendUiComponentQuery(
            message.messageId,
            component.comp_id,
            component.search_action,
            query,
            component.search_category,
          );
          setAutoCompleteData(
            result.map((option: any, index: number) => ({
              id: option.value || index,
              title: option.label
                ? option.label
                : option?.value
                  ? option?.value
                  : '',
            })),
          );
          component.options = result;
          onChange(component, query);
          setLoading(false);
          dropdownController.current?.open();
        }, 300);
      } catch (err) {
        setLoading(false);
      }
    },
    [message],
  );

  return (
    <AutocompleteDropdown
      //@ts-ignore
      ref={dropdownController}
      clearOnFocus={false}
      closeOnBlur={false} // Ensure dropdown does not close on blur
      closeOnSubmit={false} // Ensure dropdown does not close on submit
      showChevron={true}
      controller={controller => {
        dropdownController.current = controller;
      }}
      dataSet={autoCompleteData} // Use autoCompleteData as dataset
      useFilter={false}
      loading={loading}
      debounce={600}
      textInputProps={{
        placeholder: component.placeholder,
        placeholderTextColor: defaultPlaceholderTextColor,
        style: {color: textColor, fontSize: defaultInputFieldFontSize * fontScale, minHeight: Platform.OS === 'android' ?  40 * fontScale : 30 * fontScale},
        value: inputText, // Bind input text to state
        allowFontScaling,
        onChangeText: (query: string) => {
          setInputText(query); // Update input text state
          onAutoComplete(component, query);
        },
      }}
      suggestionsListContainerStyle={{backgroundColor}}
      suggestionsListTextStyle={{color: textColor, fontSize: defaultFontSize * fontScale}}
      initialValue={initialValue}
      onSelectItem={(item: any) => {
        setInputText(item?.title || ''); // Update input text state with selected item
        onChange(component, item?.id);
      }}
      rightButtonsContainerStyle={{
        paddingTop: Platform.OS === 'android' ?  15 * fontScale: 8 * fontScale
      }}
      onChangeText={(query: string) => onAutoComplete(component, query)}
      inputContainerStyle={{backgroundColor, borderRadius: 10}}
    />
  );
};

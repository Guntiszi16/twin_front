import {
  ComponentTypes,
  ListOfStationaryComponents,
  IMessage,
} from '@twin-shared';

import {
  Flex,
  Icon as AntIcons,
  Toast,
  View,
  Form,
} from '@ant-design/react-native';
import Icon from 'react-native-vector-icons/Octicons';
import {getDefaultValues} from '@twin-shared/lib/utility/getDefaultValues';
import React, {useCallback, useContext, useEffect, useMemo} from 'react';
import {Platform} from 'react-native';
import {ListView} from '../../components/ListView';
import {Dropdown} from '../../components/DropDown';
import {Label} from '../../components/Label';
import {
  ActionButton,
  AutoCompleteInput,
  CheckBoxInput,
  DateInput,
  DateRangeInput,
  FileInput,
  FlightMultiSegment,
  FlightSegment,
  FlightSummary,
  FlightSummaryTravelList,
  HotelRoom,
  HotelSummary,
  HotelSummaryTravelList,
  HtmlView,
  Image,
  NumberInput,
  PasswordInput,
  RadioButtonInput,
  RadioInput,
  RangeSliderInput,
  SelectInput,
  SliderInput,
  SubmitButton,
  SwitchInput,
  TextInput,
  TimeInput,
  TimeRangeInput,
  Unknown,
  VideoPlayback,
  WithExtra,
  WithExtraWrap,
  ChartLine,
  ChartBar,
  ChartPie,
  ChartScatter,
  AudioPlayback,
  TakePhotoInput,
 } from '../../components';
import layout from '../../layout';
import useStyles from './styleSheet';
import {useDispatch} from 'react-redux';
import {Row} from '../../components';
import {AppText} from '../../components/AppText';
import {ThemeContext, useSocketContext} from '../../providers';
import {setAIAgentTyping, updateFormData} from './messageSlice';
import { UserSettings } from '../../components/UserSettings';
import { Animation } from '../../components/Animation';
import { DateTimeView } from '../../components/DateTimeInput';
import { CaptureUploadInput } from '../../components/CaptureUploadInput';

interface UiComponentProps {
  message: IMessage;
  message_id?: string;
  sx?: any;
}

const showToast = (message: string) => {
  Toast.info({
    content: message,
    duration: 3,
    stackable: true,
  });
};

export const UiComponent = ({message, message_id}: UiComponentProps) => {
  if (!message || Object.keys(message).length == 0) return <></>;
  const {theme, fontScale} = useContext(ThemeContext);
  const styles = useStyles(theme, layout, message.sender);
  const dispatch = useDispatch();
  const onSubmit = () => form.submit();
  const initialValues = useMemo(() => getDefaultValues(message), [message]);
  const [data, setData] = React.useState<any>(initialValues);
  const noView = useMemo(
    () =>
      message?.payload?.children?.every((a: any) =>
        ListOfStationaryComponents.includes(a.comp_type),
      ),
    [message.payload?.children],
  );
  const {sendUiResponse, sendUiComponentChange, sendUiComponentQuery} =
    useSocketContext();
  const [form] = Form.useForm();

  useEffect(() => {
    dispatch(updateFormData(data));
  }, [data]);

  useEffect(() => {
    setData(initialValues);
    form.setFieldsValue(initialValues);
   }, [initialValues]); 

  const onChangeText = useCallback(
    (component: any, value: any) => {
      setData((prev: any) => ({
        ...prev,
        [component.comp_id]: value,
      }));
      form.setFieldsValue({[component.comp_id]: value});
    },
    [message, data],
  );

  const onChange = useCallback(
    (component: any, value: any) => {
      setData((prev: any) => ({
        ...prev,
        [component.comp_id]: value,
      }));

      if (component.send_on_change) {
        sendUiComponentChange(message.messageId, component.comp_id, value);
      }

      form.setFieldsValue({[component.comp_id]: value});

      if (component.submit_on_change) {
        dispatch(setAIAgentTyping(true));
        sendUiResponse(message.messageId, {
          ...data,
          [component.comp_id]: value,
        });
      }
    },
    [message, data],
  );

  const getError = (key: string) => message.payload.errors?.[key];

  const renderInput = useCallback(
    (component: any, args: any = {}) => {
      const {extra, onExtraClick, ...rest} = args;

      switch (component.comp_type) {
        /**
         * TextInput
         *
         */
        case ComponentTypes.TextInput:
          return (
            <TextInput
              {...{component, data, args, extra, onExtraClick, onChange, onChangeText}}
            />
          );
        /**
         * PasswordInput
         *
         */
        case ComponentTypes.PasswordInput:
          return (
            <PasswordInput
              {...{component, data, args, extra, onExtraClick, onChange}}
            />
          );
        /**
         * NumberInput
         *
         */
        case ComponentTypes.NumberInput:
          return (
            <WithExtraWrap extra={extra} onClick={onExtraClick}>
              <NumberInput {...{component, data, args: rest, onChange}} />
            </WithExtraWrap>
          );
        /**
         * RangeSliderInput
         *
         */
        case ComponentTypes.RangeSliderInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <RangeSliderInput {...{component, data, args: rest, onChange}} />
            </WithExtra>
          );
        /**
         * SliderInput
         *
         */
        case ComponentTypes.SliderInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <SliderInput {...{component, data, args: rest, onChange}} />
            </WithExtra>
          );
        /**
         * SwitchInput
         *
         */
        case ComponentTypes.SwitchInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <SwitchInput {...{component, data, args: rest, onChange}} />
            </WithExtra>
          );

        /**
         * DateInput
         *
         */
        case ComponentTypes.DateInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <DateInput {...{component, data, args: rest, onChange, onChangeText}} />
            </WithExtra>
          );
        /**
         * DateRangeInput
         *
         */
        case ComponentTypes.DateRangeInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <DateRangeInput {...{component, data, args: rest, onChange}} />
            </WithExtra>
          );
        /**
         * TimeInput
         *
         */
        case ComponentTypes.TimeInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <TimeInput {...{component, data, args: rest, onChange,onChangeText}} />
            </WithExtra>
          );
        /**
         * DateTimeInput
         *
         */
        case ComponentTypes.DateTimeInput:
           return (
             <WithExtra extra={extra} onClick={onExtraClick}>
              <DateTimeView {...{component, data, args: rest, onChange,onChangeText}} />
            </WithExtra>
          );

        /**
         * SelectInput
         *
         */
        case ComponentTypes.SelectInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <SelectInput
                allowMultiSelect={false}
                {...{component, data, args: rest, onChange}}
              />
            </WithExtra>
          );

        /**
         * MultiSelectInput
         *
         */
        case ComponentTypes.MultiSelectInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <SelectInput
                allowMultiSelect={true}
                {...{component, data, args: rest, onChange}}
              />
            </WithExtra>
          );
        /**
         * TimeRangeInput
         *
         */
        case ComponentTypes.TimeRangeInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <TimeRangeInput {...{component, data, args: rest, onChange, onChangeText}} />
            </WithExtra>
          );
        /**
         * FileInput
         *
         */
        case ComponentTypes.FileInput:
          return (
            <WithExtra extra={extra} onClick={onExtraClick}>
              <FileInput {...{component, data, args: rest, onChange}} />
            </WithExtra>
          );

          
       case ComponentTypes.CapturePhotoInput:
          return (<CaptureUploadInput withoutForm={true} args={undefined} {...{ component, data, onChange }} />);

        /**
         * RadioInput
         *
         */
        case ComponentTypes.RadioInput:
          return (
            <RadioInput
              {...{component, data, args, extra, onExtraClick, onChange}}
            />
          );

        /**
         * CheckBoxInput
         *
         */
        case ComponentTypes.CheckBoxInput:
          return (
            <CheckBoxInput
              {...{component, data, args, extra, onExtraClick, onChange}}
            />
          );
        /**
         * RadioButtonInput
         *
         */
        case ComponentTypes.RadioButtonInput:
          return (
            <RadioButtonInput
              {...{component, data, args, extra, onExtraClick, onChange}}
            />
          );
        /**
         * AutoCompleteInput
         *
         */
        case ComponentTypes.AutoCompleteInput:
          return (
            //@ts-ignore
            <AutoCompleteInput
              sendUiComponentQuery={sendUiComponentQuery}
              message={message}
              {...{component, data, args: rest, onChange}}
            />
          );
        case ComponentTypes.Animation:
            return (<Animation component={component} />);
 
        /**
         * Unknown
         *
         */
        default:
          return <Unknown {...{component}} />;
      }
    },
    [data, message, theme, fontScale],
  );

  const InputWrapper = useCallback(
    ({component, children}: any) => {
      const error = getError(component.comp_id);
      let label_width= component.label_width; 
      return (
        <Form.Item
          key={component.comp_id}
          name={component.comp_id}
          styles={{
            Item: styles.uic_form_item,
            Line: {...styles.uic_form_line, borderBottomWidth: 0},
          }}
          validateStatus={error ? 'error' : undefined}
          help={error}
          style={[styles.bg_transparent, {borderBottomWidth: 0}]}
          // noStyle={true}
          rules={[
            {
              required: component.validation_rules?.required,
              message: `This field is required.`,
            },
          ]}>
          <Flex direction="column" key={component.comp_id} align="start">
            <Flex
              direction="row"
              key={component.comp_id}
              align="center"
              justify="start">
              {component.label_icon && (
                <Flex.Item
                  style={{flex: 0, marginRight: 8}}
                  onPress={() =>
                    component.label ? showToast(component.label) : null
                  }>
                    <AntIcons
                      
                      color={'grey'}
                      name={component.label_icon || 'info-circle'}
                    />
                </Flex.Item>
              )}
              {(component.comp_type === ComponentTypes.CheckBoxInput
              && component.label_position=== 'right') ? null :
                component.label && (
                  <Flex.Item
                    style={{flex: 0, marginRight: 8}}
                    onPress={() =>
                      component.label ? showToast(component.label) : null
                    }>
                    <AppText style={{
                        width:component.label?.length > 0 && label_width ?  label_width : "none",
                        textAlign: component.label_text_align
                    }}>{component.label}</AppText>
                  </Flex.Item>
                )}
              <Flex.Item style={{flex: 1}}>{children}</Flex.Item>
            </Flex>
          </Flex>
        </Form.Item>
      );
    },
    [message, theme, fontScale],
  );

  const renderComponent = useCallback(
    (component: any, args: any = {}) => {
      if (!component || Object.keys(component).length == 0) return <></>;

      const type = component.comp_type;
      const uiArgs = component.ui_args?.mobile ?? {};

      if (type === ComponentTypes.Form) {
        return (
          <View style={styles.uic_render_wrapper}>
            <View style={noView ? {height: 0} : styles.uic_render_container}>
              <Form
                form={form}
                colon={false}
                key={component.comp_id}
                styles={{
                  Body: styles.transparent,
                  List: styles.transparent,
                  BodyBottomLine: styles.body_bottom,

                }}
                initialValues={initialValues}
                onFinish={async () => {
                  dispatch(setAIAgentTyping(true));
                  sendUiResponse(message.messageId, data);
                }}
                {...uiArgs}
                {...args}
                labelStyle={{
                  textAlign: component.label_align ? component.label_align : 'right'
                }}
              >
                {component.title && (
                  <Form.Item
                    style={styles.form_title}
                    label={
                      <AppText style={{ color: theme.colors.textPrimary }}>
                        {component.title}
                      </AppText>
                    }
                    key={`form-item-${component.comp_id}`}
                  />
                )}
                {component.children.map((child: any) => (
                  <View key={child.comp_id} style={{ flex: 1 }}>
                    {renderComponent(child)}
                  </View>
                ))}
              </Form>
            </View>
          </View>
        );
      }

      if (type?.startsWith('input:') && type!= ComponentTypes.TakePictureButton) {
        return (
          <InputWrapper component={component} key={component.comp_id}>
            {renderInput(component, {...uiArgs, ...args})}
          </InputWrapper>
        );
      }

      switch (type) {
        /**
         * Row
         *
         */
        case ComponentTypes.Row:
          return <Row component={component} render={renderComponent} />;
        /**
         * InputWithAddons
         *
         */
        case ComponentTypes.InputWithAddons:
          const addonsUiArgs = component.after.ui_args?.mobile ?? {};
          return renderComponent(component.children[0], {
            extra: component.after ? (
              <View style={{width: 100}}>
                {renderInput(component.after, addonsUiArgs)}
              </View>
            ) : null,
          });
        /**
         * wrapper
         *
         */
        case 'wrapper:input_with_toast_hint':
          if (Platform.OS === 'ios') {
            return renderComponent(component.children[0], {
              extra: (
                <AntIcons
                  color={'grey'}
                  name="question-circle"
                  style={styles.ml_8}
                />
              ),
              onExtraClick: () => showToast(component.title),
            });
          } else {
            return renderComponent(component.children[0], {
              extra: (
                <Icon color={'grey'} name="question" style={styles.ml_8} />
              ),
              onExtraClick: () => showToast(component.title),
            });
          }
        /**
         * InputWithToastHint
         *
         */
        case ComponentTypes.InputWithToastHint:
          return renderComponent(component.children[0], {
            extra: <Icon name="question-circle" style={{marginLeft: 8}} />,
            onExtraClick: () => showToast(component.title),
          });
        /**
         * Image
         *
         */
        case ComponentTypes.Image:
          return <Image {...{component, data, args, onChange}} />;

        /**
         * SubmitButton
         *
         */
        case ComponentTypes.SubmitButton:
          return (
            <SubmitButton
              component={component}
              messageid={message.messageId}
              data={data}
              args={args}
              onSubmit={onSubmit}
            />
          );
        /**
         * ActionButton
         *
         */
        case ComponentTypes.ActionButton:
          return (
            <ActionButton
              component={component}
              msgid={message_id ?? message['messageId']}
              args={args}
              data={data}
            />
          );
       
        
        /**
         * List
         *
         */
        case ComponentTypes.List:
          return (
            <ListView component={component} render={renderComponent}></ListView>
          );
        /**
         * DropDown
         *
         */
        case ComponentTypes.DropDown:
          return (
            <Dropdown component={component} render={renderComponent}></Dropdown>
          );
        /**
         * Label
         *
         */
        case ComponentTypes.Label:
          return <Label component={component}></Label>;
        /**
         * FlightSummary
         *
         */
        case ComponentTypes.FlightSummary:
          return <FlightSummary component={component} />;
        /**
         * FlightSegment
         *
         */
        case ComponentTypes.FlightSegment:
          return <FlightSegment component={component} />;
        /**
         * FlightMultiSegment
         *
         */
        case ComponentTypes.FlightMultiSegment:
          return (
            <FlightMultiSegment
              component={component}
              render={renderComponent}
            />
          );
        /**
         * HotelSummary
         *
         */
        case ComponentTypes.HotelSummary:
          return <HotelSummary component={component} />;
        /**
         * HotelRoom
         *
         */
        case ComponentTypes.HotelRoom:
          return <HotelRoom component={component} />;
        /**
         * FlightSummaryTravelList
         *
         */
        case ComponentTypes.FlightSummaryTravelList:
          return <FlightSummaryTravelList component={component} />;
        /**
         * HotelSummaryTravelList
         *
         */
        case ComponentTypes.HotelSummaryTravelList:
          return <HotelSummaryTravelList component={component} />;

        /**
         * Html View
         */
        case ComponentTypes.HTMLView:
          return (
            <HtmlView viewId={component.comp_id} htmlContent={component?.html} />
          );

        /**
         * Video View
         */
        case ComponentTypes.VideoPlayback:
           return <VideoPlayback component={component} />
           
        /**
         * Audio View
         */
         case ComponentTypes.AudioPlayback:
          return <AudioPlayback component={component} />

        /**
         * Chart View
         */
        case ComponentTypes.ChartScatter:
          return <ChartScatter allargs={component} />;

        case ComponentTypes.ChartLine:
          return <ChartLine allargs={component} />;

        case ComponentTypes.ChartBar:
          return <ChartBar allargs={component} />;

        case ComponentTypes.ChartPie:
          return <ChartPie allargs={component} />;

        case ComponentTypes.CapturePhotoInput:
          return (<CaptureUploadInput args={undefined} {...{ component, data, onChange }} />);

        /**
         * YourCart
         * YourList
         *
         */
        case ComponentTypes.YourCart:
        case ComponentTypes.YourList:
          return <></>;

        /**
         * User Settings
         */
        case ComponentTypes.UserSettings:
          return <UserSettings args={component.args} />;

         case ComponentTypes.Animation:
            return (<Animation component={component} />);
 
        /**
         * Unknown
         *
         */
        default:
          return <Unknown {...{component}} />;
      }
    },
    [data, message, theme, fontScale],
  );

  return renderComponent(message.payload);
};

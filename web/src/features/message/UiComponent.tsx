import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import "./styles.css";
import { ComponentTypes, ListOfStationaryComponents } from "@twin-shared";
import { getDefaultValues } from "@twin-shared/lib/utility/getDefaultValues";
import { useSocketContext } from "../../providers";
import { ThemeContext } from "../../providers/ThemeProvider";
import { Alert, Form } from "antd";
import { setAIAgentTyping, updateFormData } from "./messageSlice";
import { useDispatch } from "react-redux";
import {
  ActionButton,
  AntdIcon,
  DateInput,
  DateRangeInput,
  Dropdown,
  FileInput,
  FlightMultiSegment,
  FlightSegment,
  FlightSummary,
  FlightTravelListSummary,
  HotelRoom,
  HotelSummary,
  HotelTravelListSummary,
  HtmlView,
  List,
  NumberInput,
  PasswordInput,
  RadioButtonInput,
  RadioInput,
  AutoCompleteInput,
  RangeSliderInput,
  Row,
  SelectInput,
  SliderInput,
  SubmitButton,
  SwitchInput,
  TextInput,
  TimeInput,
  TimeRangeInput,
  Unknown,
  VideoPlayback,
  Image,
  Tooltip,
  Label,
  CheckBoxInput,
  ChartScatter,
  ChartBar,
  ChartPie,
  ChartLine,
  AudioPlayback,
  TakePhotoInput
} from "../../components";
import { defaultBubbleMessageFontSize, defaultFontSize } from "../../utility";
import { UserSettings } from "../../components/UserSettings";
import { Animation } from "../../components/Animation";
import { DateTimeInput } from "../../components/DateTimeInput";
import { CaptureUploadInput } from "../../components/CaptureUploadInput";

interface UiComponentProps {
  message: any;
  message_id?: string;
}

export const UiComponent = ({ message, message_id }: UiComponentProps) => {
  const dispatch = useDispatch();
  const { theme, fontScale } = useContext(ThemeContext);
  const initialValues = useMemo(() => getDefaultValues(message), [message]);
  const { sendUiResponse, sendUiComponentChange, sendUiComponentQuery } =
    useSocketContext();
  const [form] = Form.useForm();
  const [data, setData] = React.useState<any>(initialValues);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const ASTERISKWIDTH =14

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);  
    }; 
    window.addEventListener('resize', handleResize); 
    return () => window.removeEventListener('resize', handleResize);
  }, []); 
   

  useEffect(() => {
    if (
      Object.keys(initialValues).length > 0 &&
      Object.keys(data).length === 0
    ) {
      setData(initialValues);
    }
  }, [initialValues]);

  const noView = useMemo(() => {
    const children = message.payload?.children; 
    if (!Array.isArray(children)) return false; 
    return children.every(child => 
      ListOfStationaryComponents.includes(child?.comp_type)
    );
  }, [message.payload?.children]);


  useEffect(() => {
    dispatch(updateFormData(data));
  }, [data]);

  const getError = (key: string) => {
    return message.payload.errors?.[key];
  };

  const onChangeText = useCallback(
    (component: any, value: any) => {
      setData((prev: any) => ({
        ...prev,
        [component.comp_id]: value,
      })); 

      form.setFieldsValue({ [component.comp_id]: value }); 
    },
    [message, setData, data]
  );

  const onChange = useCallback(
    (component: any, value: any) => {
      setData((prev: any) => ({
        ...prev,
        [component.comp_id]: value,
      }));

      form.setFieldsValue({ [component.comp_id]: value });

      if (component.send_on_change) {
        sendUiComponentChange(message.messageId, component.comp_id, value);
      }
      if (component.submit_on_change) {
        sendUiResponse(message.messageId, {
          ...data,
          [component.comp_id]: value,
        });
        dispatch(setAIAgentTyping(true));
      }
    },
    [message, setData, data]
  );

  

  const InputWrapper = useCallback(
    ({ component, children }: any) => {
      const error = getError(component.comp_id); 
      let label_width= component.label_width;
      const required_= component.validation_rules?.required;
      if(required_ && label_width >ASTERISKWIDTH){
        label_width=label_width-ASTERISKWIDTH;
      }  

      return (
        <Form.Item
          key={component.comp_id} 
          label={(component.comp_type=== ComponentTypes.CheckBoxInput  && component.label_position=== 'right') ? '': (
              <span style={{
                color: theme.colors.textPrimary,
                textAlign: component.label_text_align,
                fontSize: defaultFontSize * fontScale,
                width:  window.innerWidth < 640 ?  '100%'  : component.label?.length > 0 && label_width ?  label_width : "none",
                }}>
                {component.label}
              </span> 
            )
          }
          name={component.comp_id}
          validateStatus={error ? "error" : undefined}
          help={error}
          style={{ marginBottom: 4, color: theme.colors.textPrimary }}
          rules={[
            {
              required: required_,
              message: `This field is required.`,
            },
          ]}
        >
          <div 
          style={{
            display:'flex', 
            overflow:'visible',
            flexWrap:'wrap'}}
            >
            {component.label_icon && (
              <AntdIcon
                type={component.label_icon}
                style={{ marginRight: 4 }}
                key={`icon-${component.comp_id}`}
              />
            )}
            {children}
          </div>
        </Form.Item>
      );
    },
    [message, theme.isDark, fontScale]
  );

  const renderInput = useCallback(
    (component: any, args: any = {}) => {
      const { extra, onExtraClick, ...rest } = args;
      switch (component.comp_type) {
        /**
         * TextInput
         *
         */
        case ComponentTypes.TextInput:
          return <TextInput {...{ component, data, args, extra, onChange,onChangeText }} />;

        /**
         * PasswordInput
         *
         */
        case ComponentTypes.PasswordInput:
          return (
            <PasswordInput {...{ component, data, args, extra, onChange }} />
          );

        /**
         * NumberInput
         *
         */
        case ComponentTypes.NumberInput:
          return <NumberInput {...{ component, data, args: rest, onChange }} />;

        /**
         * RangeSliderInput
         *
         */
        case ComponentTypes.RangeSliderInput:
          return (
            <RangeSliderInput {...{ component, data, args: rest, onChange }} />
          );

        /**
         * SliderInput
         *
         */
        case ComponentTypes.SliderInput:
          return <SliderInput {...{ component, data, args: rest, onChange }} />;

        /**
         * SwitchInput
         *
         */
        case ComponentTypes.SwitchInput:
          return <SwitchInput {...{ component, data, args: rest, onChange }} />;

        /**
         * DateInput
         *
         */
        case ComponentTypes.DateInput:
          return <DateInput {...{ component, data, args: rest, onChange, onChangeText }} />;

        /**
         * DateRangeInput
         *
         */
        case ComponentTypes.DateRangeInput:
          return (
            <DateRangeInput {...{ component, data, args: rest, onChange }} />
          );

        /**
         * TimeInput
         *
         */
        case ComponentTypes.TimeInput:
          return <TimeInput {...{ component, data, args: rest, onChange,onChangeText }} />;

        case ComponentTypes.DateTimeInput:
          return <DateTimeInput {...{ component, data, args: rest, onChange,onChangeText }} />;

        /**
         * TimeRangeInput
         *
         */
        case ComponentTypes.TimeRangeInput:
          return (
            <TimeRangeInput {...{ component, data, args: rest, onChange,onChangeText }} />
          );

        /**
         * SelectInput
         *
         */
        case ComponentTypes.SelectInput:
          return (
            <SelectInput
              allowMultiSelect={false}
              {...{ component, data, args: rest, onChange }}
            />
          );

        /**
         * MultiSelectInput
         *
         */
        case ComponentTypes.MultiSelectInput:
          return (
            <SelectInput
              allowMultiSelect={true}
              {...{ component, data, args: rest, onChange }}
            />
          );
         /**
         * CapturePhotoInput
         *
         */
        case ComponentTypes.CapturePhotoInput: 
          return (<CaptureUploadInput {...{ component, data, args: rest, onChange }} />
            ); 
        /**
         * FileInput
         *
         */
        case ComponentTypes.FileInput:
          return <FileInput {...{ component, data, args: rest, onChange }} />;

        /**
         * RadioInput
         *
         */
        case ComponentTypes.RadioInput:
          return (
            <RadioInput
              {...{ component, data, args, extra, onExtraClick, onChange }}
            />
          );

        /**
         * RadioButtonInput
         *
         */
        case ComponentTypes.RadioButtonInput:
          return (
            <RadioButtonInput
              {...{ component, data, args, extra, onExtraClick, onChange }}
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
              {...{ component, data, args: rest, onChange }}
            />
          );

        /**
         * CheckBoxInput
         *
         */
        case ComponentTypes.CheckBoxInput:
          return (
            <CheckBoxInput {...{ component, data, args, extra, onChange }} />
          );

        case ComponentTypes.Animation:
            return (<Animation component={component} />);
 
        /**
         * Unknown
         *
         */
        default:
          return <Unknown {...{ component }} />;
      }
    },
    [message, data]
  );

  const renderComponent = useCallback(
    (component: any, index?: number) => {
    // Ensure component is not null or undefined
    if (!component) {
      // console.error("Component is null or undefined:", component);
      return null;
    } 
     const type = component?.comp_type;
     const uiArgs = component.ui_args?.web ?? {}

      if (type === ComponentTypes.Form) {
        return (
        <Form
            form={form}
            colon={false}
            key={component.comp_id}
            initialValues={initialValues}
            onFinish={() => {
              sendUiResponse(message.messageId, data);
              dispatch(updateFormData(data));
              dispatch(setAIAgentTyping(true));
            }}
            {...uiArgs}
            className={noView ? "h-0" : ""}  
            labelAlign={component.label_align}
            labelWrap={component.label_wrap}
            >
            {component.title && (
              <Form.Item
                style={{ marginBottom: 4, color: theme.colors.textPrimary }}
                label={ 
                  <span style={{ color: theme.colors.textPrimary, fontSize : defaultBubbleMessageFontSize * fontScale }}>
                    {component.title}
                  </span>
                }
                key={`form-item-${component.comp_id}`}
              />
            )}
            {component.children.map((child: any, idx: number) =>
              renderComponent(child, idx)
            )}
          </Form>
        );
      }

      if (type?.startsWith("input:")) {
        return (
          <InputWrapper component={component} key={component.comp_id}>
            {renderInput(component, uiArgs)}
          </InputWrapper>
        );
      }

      switch (type) {
        /**
         * Row
         *
         */
        case ComponentTypes.Row:
          return (
            <Row
              component={component}
              render={renderComponent}
              key={`row-${component.comp_id}` || `row-${index}`}
            />
          );

        /**
         * InputWithAddons
         *
         */
        case ComponentTypes.InputWithAddons:
          const childrenUiArgs = component.children[0].ui_args?.web ?? {}
          return (
            <InputWrapper component={component.children[0]} key={component.comp_id}>
              {renderInput(component.children[0], {
                ...childrenUiArgs,
                addonBefore: component.before
                  ? renderInput(component.before)
                  : null,
                addonAfter: component.after
                  ? renderInput(component.after)
                  : null,
              })}
            </InputWrapper>
          );

        /**
         * Tooltip
         *
         */
        case ComponentTypes.Tooltip:
          return <Tooltip component={component} render={renderComponent} />;

        /**
         * Image
         *
         */
        case ComponentTypes.Image:
          return <Image component={component} />;

        /**
         * SubmitButton
         *
         */
        case ComponentTypes.SubmitButton:
          return (
            <SubmitButton
              component={component}
              key={`submit-button-${index}`}
            />
          );

        /**
         * ActionButton
         *
         */
        case ComponentTypes.ActionButton:
          return (
            <ActionButton
              //@ts-ignore
              messageid={message_id ?? message["messageId"]}
              component={component}
              data={data}
              key={`action-button-${index}`}
            />
          );
        
        /**
         * List
         *
         */
        case ComponentTypes.List:
          return (
            <List
              component={component}
              render={renderComponent}
              key={`twin-list-${index}`}
            />
          );

        /**
         * DropDown
         *
         */
        case ComponentTypes.DropDown:
          return (
            <Dropdown
              component={component}
              render={renderComponent}
              key={`twin-dropdown -${index}`}
            />
          );

        /**
         * Label
         *
         */
        case ComponentTypes.Label:
          return <Label component={component} key={`label-${index}`} />;

        /**
         * FlightSummary
         *
         */
        case ComponentTypes.FlightSummary:
          return (
            <FlightSummary
              args={component.args}
              key={`flight-summary-${index}`}
            />
          );

        /**
         * FlightSegment
         *
         */
        case ComponentTypes.FlightSegment:
          return (
            <FlightSegment
              args={component.args}
              key={`flight-segment-${index}`}
            />
          );

        /**
         * FlightMultiSegment
         *
         */
        case ComponentTypes.FlightMultiSegment:
          return (
            <FlightMultiSegment
              args={component.args}
              children={component.children}
              render={renderComponent}
              key={`flight-multi-segment-${index}`}
            />
          );

        /**
         * HotelSummary
         *
         */
        case ComponentTypes.HotelSummary:
          return (
            <HotelSummary
              component={component}
              key={`hotel-summary-${index}`}
            />
          );

        /**
         * HotelRoom
         *
         */
        case ComponentTypes.HotelRoom:
          return (
            <HotelRoom component={component} key={`hotel-room-${index}`} />
          );

        /**
         * FlightSummaryTravelList
         *
         */
        case ComponentTypes.FlightSummaryTravelList:
          return (
            <FlightTravelListSummary
              component={component}
              key={`flight-travel-list-summary-${index}`}
            />
          );

        /**
         * HotelSummaryTravelList
         *
         */
        case ComponentTypes.HotelSummaryTravelList:
          return (
            <HotelTravelListSummary
              component={component}
              key={`hotel-travel-list-summary-${index}`}
            />
          );

        /**
         * Html View
         */
        case ComponentTypes.HTMLView:
          return (
            <HtmlView
              key={"row-item-htmlview-" + component.comp_id}
              htmlContent={component?.html}
            />
          );
        /**
         * Video View
         */
        case ComponentTypes.VideoPlayback:
          return <VideoPlayback key={component.comp_id}  component={component} />
        
         /**
         * Audio View
         */
         case ComponentTypes.AudioPlayback:
          return <AudioPlayback component={component} /> 

        /**
         * Charts View
         */
        case ComponentTypes.ChartScatter:
          return <ChartScatter allargs={component} />;

        case ComponentTypes.ChartLine:
          return <ChartLine allargs={component} />;

        case ComponentTypes.ChartBar:
          return <ChartBar allargs={component} />;

        case ComponentTypes.ChartPie:
          return <ChartPie allargs={component} />;

     
        /**
         * YourCart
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
          return <Unknown {...{ component }} key={component.comp_id || `unknown-${index}`}/>;
      }
    },
    [message, data, theme.isDark, fontScale]
  );

  return renderComponent(message.payload);
};

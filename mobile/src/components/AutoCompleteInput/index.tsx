import React from 'react';
import {View} from 'react-native';
import {Autocomplete} from '../Autocomplete';
import {IMessage} from '@twin-shared';

interface AutoCompleteInput {
  data: any;
  component: any;
  message: IMessage;
  sendUiComponentQuery: (
    messageId: any,
    componentId: any,
    action: any,
    query: any,
    category: any,
  ) => Promise<any>;
  onChange: (component: any, value: any) => Promise<any>;
}

export const AutoCompleteInput = (props: AutoCompleteInput) => {
  const {data, component, message, onChange, sendUiComponentQuery, ...rest} =
    props;
  return (
    <View>
      <Autocomplete
        key={component.comp_id}
        component={component}
        data={data}
        message={message}
        onChange={onChange}
        sendUiComponentQuery={sendUiComponentQuery}
      />
    </View>
  );
};

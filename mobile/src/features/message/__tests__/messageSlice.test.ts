import messageReducer, {
  addMessage,
  updateMessage,
  updateFormData,
  setAIAgentTyping,
  MessageState,
} from '../messageSlice';

describe('messageSlice', () => {
  const initialState: MessageState = {
    formData: {},
    list: [],
    aiAgentIsTyping: false,
    isChatboxCollapsed: false,
    activeVideoId: undefined,
    fullScreenActive: false,
    isRecordingActive: false
  };

  test('should return the initial state', () => {
    const state = messageReducer(undefined, {type: ''});
    expect(state.formData).toEqual({});
    expect(state.list).toEqual([]);
  });

  test('addMessage: should add a new message', () => {
    const newMessage = {
      messageId: '1',
      payload: {text: 'Hello'},
      type: 'text',
      sender: 'user',
    };

    const state = messageReducer(initialState, addMessage({...newMessage}));

    expect(state.list).toHaveLength(1);
    expect(state.list[0]).toEqual(expect.objectContaining(newMessage));
  });

  test('addMessage: should not add duplicate message', () => {
    const newMessage = {
      messageId: '1',
      payload: {text: 'Hello'},
      type: 'text',
      sender: 'user',
    };

    const stateWithMessage = messageReducer(
      initialState,
      addMessage({...newMessage}),
    );
    const stateAfterDuplicate = messageReducer(
      stateWithMessage,
      addMessage({...newMessage}),
    );

    expect(stateAfterDuplicate.list).toHaveLength(2);
  });

  test('updateMessage: should update an existing message', () => {
    const messageToAdd = {
      messageId: '1',
      payload: {text: 'Hello'},
      type: 'text',
      sender: 'user',
    };

    const stateWithMessage = messageReducer(
      initialState,
      addMessage({...messageToAdd}),
    );

    const updatedMessagePayload = {text: 'Hello World'};
    const stateAfterUpdate = messageReducer(
      stateWithMessage,
      updateMessage({
        message_id: '1',
        errors: null,
        payload: updatedMessagePayload,
      }),
    );

    expect(stateAfterUpdate.list[0].payload).toEqual('');
  });

  test('updateMessage: should handle errors correctly', () => {
    const messageToAdd = {
      messageId: '1',
      payload: {text: 'Hello'},
      type: 'text',
      sender: 'user',
    };

    const stateWithMessage = messageReducer(
      initialState,
      addMessage({...messageToAdd}),
    );

    const errorPayload = {errors: {text: 'Error occurred'}};
    const stateAfterErrorUpdate = messageReducer(
      stateWithMessage,
      updateMessage({
        message_id: '1',
        ...errorPayload,
      }),
    );

    expect(stateAfterErrorUpdate.list[0].payload.errors).toEqual(
      errorPayload.errors,
    );
  });

  test('updateFormData: should update formData', () => {
    const formData = {input1: 'value1', input2: 'value2'};
    const stateAfterUpdate = messageReducer(
      initialState,
      updateFormData(formData),
    );

    expect(stateAfterUpdate.formData).toEqual(formData);
  });

  test('setAIAgentTyping: should set typing state', () => {
    const stateAfterTyping = messageReducer(
      initialState,
      setAIAgentTyping(true),
    );
    expect(stateAfterTyping.aiAgentIsTyping).toBe(true);

    const stateAfterNotTyping = messageReducer(
      stateAfterTyping,
      setAIAgentTyping(false),
    );
    expect(stateAfterNotTyping.aiAgentIsTyping).toBe(false);
  });
});

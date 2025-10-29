import {createSlice} from '@reduxjs/toolkit';
import {MessageSender, MessageType} from '@twin-shared';
import {randomId, filterInputs} from '@twin-shared';
import {ComponentTypes} from '@twin-shared';
interface Message {
  messageId: string;
  payload: any;
  type: MessageType;
  sender: MessageSender;
  createdAt: number;
}
export interface MessageState {
  formData: any;
  list: Array<Message>;
  aiAgentIsTyping: boolean;
  activeVideoId: any;
  fullScreenActive: boolean; 
  isRecordingActive: boolean;  
  isChatboxCollapsed: boolean,
  animation:any 
}

const initialState: MessageState = {
  formData: {},
  list: [],
  aiAgentIsTyping: false,
  activeVideoId: undefined,
  fullScreenActive:false,
  isRecordingActive: false,
  isChatboxCollapsed: false,
  animation: undefined
};

const takeRight = (array: Array<any>, n = 1) =>
  n === 0 ? [] : array.slice(-n);

export const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    addMessage: (state, action) => {
      const {payload, type, sender, messageId} = action.payload;
      let uniqueMessages: Array<Message> = [];
      //remove duplicate messages
      if (messageId) {
        uniqueMessages = state.list.filter(
          (msg: Message) => msg.messageId !== messageId,
        );
      }
      const id = messageId || randomId();
      if (uniqueMessages.length === 0) {
        state.list = [
          ...takeRight(state.list, 19),
          {
            messageId: id,
            payload,
            createdAt: Date.now(),
            type,
            sender,
          },
        ];
      } else {
        state.list = [
          ...takeRight(uniqueMessages, 19),
          {
            messageId: id,
            payload,
            createdAt: Date.now(),
            type,
            sender,
          },
        ];
      }
    },
    updateMessage: (state, action) => {
      const {message_id, errors} = action.payload;
      const hasErrors = errors && Object.keys(errors).length > 0;
      const {payload} =
        state.list.find(item => item.messageId === message_id) || {};
      if (hasErrors) {
        state.list = state.list.map(item => {
          if (item.messageId === message_id) {
            return {
              ...item,
              payload: {
                ...payload,
                errors,
              },
            };
          } else {
            return item;
          }
        });
        return;
      }

      const inputs = filterInputs(payload || {});
      const questions = inputs.map(
        ({
          label,
          placeholder,
          parentTitle,
        }: {
          label: string;
          placeholder: string;
          parentTitle: string;
        }) => label || placeholder || parentTitle,
      );

      const answers = inputs.map(
        ({comp_type, comp_id}: {comp_type: string; comp_id: string}, index: number) => {
          if (comp_type === 'input:password') {
            return '********';
          }

          if (comp_type === 'input:file') {
            const files = state.formData[comp_id] ?? [];
            return files.map((file: any, index: number) => {
              if (files.length - 1 === index) {
                return `${file.metadata?.name} uploaded`;
              }
              return `${file.metadata?.name} uploaded\n`;
            });
          }

          const input = inputs[index];
          if (input.options) {
            const selectedOption = input.options.find(
              (option: any) => option.value === state.formData[comp_id],
            );
            return selectedOption
              ? selectedOption.label ?? selectedOption.value
              : state.formData[comp_id];
          }

          return state.formData[comp_id];
        },
      );

      const index = state.list.findIndex(item => item.messageId === message_id);
      state.list = [
        ...state.list.slice(0, state.list.findIndex(item => item.messageId === message_id)),
        {
          messageId: `${message_id}-questions`,
          type: 'text',
          payload: questions.join('\n'),
          createdAt: Date.now(),
          sender: 'ai_agent',
        },
        {
          messageId: `${message_id}-answers`,
          type: 'text',
          payload: answers.join('\n'),
          createdAt: Date.now(),
          sender: 'user',
        },
        ...state.list.slice(state.list.findIndex(item => item.messageId === message_id) + 1),
      ];
    },
    updateFormData: (state, action) => {
      state.formData = action.payload;
    },
    setAIAgentTyping: (state, action) => {
      state.aiAgentIsTyping = action.payload;
    },
    setActiveVideoId: (state, action) => {
      state.activeVideoId = action.payload;
    },
    setFullScreenActive: (state, action) => {
      state.fullScreenActive = action.payload;
    },
    setIsRecordingActive: (state, action) => {
      state.isRecordingActive = action.payload;
    },
    setChatboxCollapsed(state, action) {
      state.isChatboxCollapsed = action.payload;  
   },
   setAnimation: (state, action) => {
    state.animation = action.payload;
   },
   updateAnimationState: (state, action) => {
     const { comp_id } = action.payload;
     
     // Helper function to update animation in children
     const updateAnimationInChildren = (children: any[]): any[] => {
       return children.map((child: any): any => {
         if (child.comp_id === comp_id && child.comp_type === ComponentTypes.Animation) {
           return { ...child, hidden: true };
         }
         if (child.children) {
           return { ...child, children: updateAnimationInChildren(child.children) };
         }
         return child;
       });
     };

     // Update all messages that might contain the animation
     state.list = state.list.map(message => {
       if (message.type === 'ui_component' && message.payload.children) {
         return {
           ...message,
           payload: {
             ...message.payload,
             children: updateAnimationInChildren(message.payload.children)
           }
         };
       }
       return message;
     });
   },
  },
});

export const {
  addMessage,
  updateMessage,
  updateFormData,
  setAIAgentTyping,
  setActiveVideoId,
  setFullScreenActive,
  setIsRecordingActive,
  setChatboxCollapsed,
  setAnimation,
  updateAnimationState
} = messageSlice.actions;
export default messageSlice.reducer;

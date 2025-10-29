import React, {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  TwinWebsocket,
  TwinPlatform,
  TwinAppEvent,
  AppMode,
  Locale,
  TwinApiEvent,
  ComponentTypes,
} from "@twin-shared";
import { AppDispatch, RootState, useAppDispatch } from "../app/store";
import {
  addMessage,
  setAnimation,
  setAIAgentTyping,
  updateMessage,
} from "../features/message/messageSlice";
import { clearTextChat } from "../features/chat/chatSlice";
import { useSelector } from "react-redux";
import {
  setAppSettings,
  setAuthToken,
  setSessionStartTime,
  updateSessionTime,
} from "../features/app/appSlice";
import { updateCartList } from "../features/cartlist/cartlistSlice";
import env from "react-dotenv";
import { store } from "../app/store";
import { PUSH_NOTIFICATION_DEVICE_ID, PUSH_NOTIFICATION_TOKEN_ID } from "@twin-shared/lib/constants";
import AudioAlert from "./AudioAlert";
import SimpleAudioAlert from "./SimpleAudioAlert";

interface ContextProps {
  isOnline: boolean;
  changeMode: (mode: AppMode) => void;
  sendMessage: (message: any) => void;
  sendVoice: (chunk: any, seqNo: number) => void;
  sendVoiceEnd: (chunk: any, seqNo?: number) => void;
  setNotification: (message: any) => void;
  changeLocale: (locale: Locale) => void;
  overrideAuthToken: (token: string) => void;
  sendUiResponse: (messageId: string, data: any) => void;
  sendNotificationCallback: (data: any) => void;
  sendUiComponentChange: (
    messageId: string,
    componentId: string,
    value: any
  ) => void;
  sendUiComponentQuery: (
    messageId: string,
    componentId: string,
    action: any,
    query: any,
    category: string
  ) => Promise<any>;
  sendUiComponentAction: (
    messageId: string,
    componentId: string,
    action: any,
    data: any,
    action_payload:any
  ) => void;
  setUserSettings: (data: any) => void;
  reconnect: () => void;
  onMsgReceived: (listener: () => void) => void;
}

export const SocketContext = createContext<ContextProps>({
  isOnline: false,
  changeMode: () => null,
  sendMessage: () => null,
  sendVoice: () => null,
  sendVoiceEnd: () => null,
  setNotification: () => null,
  changeLocale: () => null,
  overrideAuthToken: () => null,
  sendUiResponse: () => null,
  sendUiComponentChange: () => null,
  sendNotificationCallback: () => null,
  sendUiComponentQuery: async () => null,
  sendUiComponentAction: () => null,
  setUserSettings: () => null,
  reconnect: () => null,
  onMsgReceived: () => null,
});

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { WEB_API_URL } = env;
  const textChat = useSelector((state: RootState) => state.chat.textChat);
  const authToken =
    useSelector((state: RootState) => state.app.authToken) || null;
  const [deviceId, setDeviceId] = useState("");
  const { isRecordingActive } = useSelector((state: RootState) => state.message);
  const dispatch: AppDispatch = useAppDispatch();
  const [isOnline, setIsOnline] = useState(false);
  const [isSocketConnected, setIsSocketConnected] = useState<boolean>(false);
  const [audioSrc, setAudioSrc] = useState<string | undefined>(undefined);
  const [msgReceivedListener, setMsgReceivedListener] = useState<
  (() => void) | null
  >(null);
  const audioAlertRef = useRef(null);

  const socketRef = useRef<TwinWebsocket>(
    new TwinWebsocket(
      WEB_API_URL,
      TwinPlatform.Web,
      { AUTH_TOKEN: authToken }
    )
  );

  const onMsgReceived = useCallback((listener: () => void) => {
    setMsgReceivedListener(() => listener);
  }, []);

  //#region Socket event bind
  /**
   * changeMode
   * @param mode
   * @returns
   */
  const changeMode = (mode: AppMode) => socketRef.current?.setMode(mode);

  /**
   *sendMessage
   * @param message
   */
  const sendMessage = (message: any) => {
    if (!socketRef.current.connected) {
      window.dispatchEvent(new CustomEvent(TwinAppEvent.onReconnecting));
    }
    socketRef.current?.message(message);
    if (message?.payload?.endsWith("\n")) {
      dispatch(
        addMessage({
          payload: textChat,
          type: "text",
          sender: "user",
        })
      );
      dispatch(clearTextChat());
      socketRef.current.connected && dispatch(setAIAgentTyping(true));
    }
    setTimeout(
      () => window.dispatchEvent(new CustomEvent(TwinAppEvent.onScrollToEnd)),
      500
    );
  };

  /**
   * sendVoice
   * @param chunk
   * @param seqNo
   * @returns
   */
  const sendVoice = (chunk: any, seqNo: number) => {
    if (!socketRef.current.connected) {
      window.dispatchEvent(new CustomEvent(TwinAppEvent.onReconnecting));
    }
    socketRef.current?.voiceChunk(chunk, seqNo);
  };

  /**
   * sendVoiceEnd
   * @param label
   * @returns
   */
  const sendVoiceEnd = (label: string) => socketRef.current?.voiceEnd(label);

  /**
   * setNotification
   * @param message
   * @returns
   */
  const setNotification = (message: any) =>
    socketRef.current?.setNotification(message);

  /**
   * reconnect
   * @returns
   */
  const reconnect = () => {
    window.dispatchEvent(new CustomEvent(TwinAppEvent.onReconnecting));
    socketRef.current?.reconnect();
  };

  /**
   * changeLocale
   * @param locale
   * @returns
   */
  const changeLocale = (locale: Locale) => socketRef.current?.setLocale(locale);

  /**
   * overrideAuthToken
   * @param token
   * @returns
   */
  const overrideAuthToken = (token: string) =>
    socketRef.current?.overrideQueuryParam({authToken: token, deviceId});

  /**
   * sendUiResponse
   * @param messageId
   * @param data
   * @returns
   */
  const sendUiResponse = (messageId: string, data: any) =>
    socketRef.current?.uiResponse(messageId, data);

  /**
   * sendUiComponentChange
   * @param messageId
   * @param componentId
   * @param value
   * @returns
   */
  const sendUiComponentChange = (
    messageId: string,
    componentId: string,
    value: any
  ) => socketRef.current?.uiComponentChange(messageId, componentId, value);

  /**
   * sendUiComponentQuery
   * @param messageId
   * @param componentId
   * @param action
   * @param query
   * @param category
   * @returns
   */
  const sendUiComponentQuery = (
    messageId: string,
    componentId: string,
    action: any,
    query: any,
    category: string
  ) =>
    socketRef.current?.uiComponentQuery(
      messageId,
      componentId,
      action,
      query,
      category
    );

  /**
   *
   * @param data
   * @returns
   */
  const sendNotificationCallback = (data: any) =>
    socketRef.current.sendNotificationCallback(data);

  /**
   * sendUiComponentAction
   * @param messageId
   * @param componentId
   * @param action
   * @param data
   * @param action_payload
   * @returns
   */
  const sendUiComponentAction = (
    messageId: string,
    componentId: string,
    action: any,
    data: any,
    action_payload: any =null
  ) =>{
    socketRef.current?.uiComponentAction(messageId, componentId, action, data, action_payload);
    dispatch(setAIAgentTyping(true));
  }

  /**
   * setUserSettings
   * @param data
   * @returns
   */
  const setUserSettings = (data: any) =>
    socketRef.current?.setUserSettings(data);

  //#endregion

  useEffect(() => {
    setDeviceId(localStorage.getItem(PUSH_NOTIFICATION_DEVICE_ID))
    socketRef.current?.connect();
    window.dispatchEvent(new CustomEvent(TwinAppEvent.onConnecting));

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (authToken || deviceId) {
      socketRef.current?.overrideQueuryParam({authToken, deviceId});
    }
  }, [authToken, deviceId]);

  useEffect(() => {
    const interval = setInterval(() => {
      const { lastActivityTime, appSettings } = store.getState().app;
      if (
        (Date.now() - lastActivityTime) / 1000 > appSettings?.timeoutInSeconds &&
        socketRef.current?.connected
      ) {
        console.log("disconnecting");
        socketRef.current?.disconnect();
        setIsOnline(false);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Register all event listener to websocket
  useEffect(() => {
      socketRef.current?.addEventListener(TwinApiEvent.Connect, (message) => {
      setIsOnline(true);
      setIsSocketConnected(true);
      dispatch(setSessionStartTime(Date.now()));
     });
    socketRef.current?.addEventListener(TwinApiEvent.Disconnect, () => {
      setIsSocketConnected(false);
     });
    socketRef.current?.addEventListener(TwinApiEvent.MessageAck, (message) => {
      if(message.label === "voice_transcript" ){
        dispatch(setAIAgentTyping(true));
      }else{
        dispatch(setAIAgentTyping(!!message?.keep_spinner));  
      }
      messageAckHandler(message)
      // Trigger the message received listener
      if (msgReceivedListener) {
          msgReceivedListener();
      }
    }
    );
    socketRef.current?.addEventListener(
      TwinApiEvent.Notification,
      ({ fcmTokenId }: { fcmTokenId: string }) =>
        localStorage.setItem(PUSH_NOTIFICATION_TOKEN_ID, fcmTokenId)
    );
    // VoiceAck event (single mp3)
    socketRef.current?.addEventListener(TwinApiEvent.VoiceAck, (message) => {
      dispatch(setAIAgentTyping(!!message?.keep_spinner)); 
      // Exit early if recording is active or there is text in the chat
      if (isRecordingActive || (textChat?.length > 0)) return; 
      // Stop any currently playing audio
      setAudioSrc(`data:audio/mp3;base64,${message.msg}`);
    });
    // StreamVoiceAck event (streamed audio)
    socketRef.current?.addEventListener(TwinApiEvent.StreamVoiceAck, (message) => {
       dispatch(setAIAgentTyping(!!message?.keep_spinner));
      if (isRecordingActive || (textChat?.length > 0)) return; 
      
       audioAlertRef.current?.pushAudioChunk(message); 
    });
 
     socketRef.current?.addEventListener(
      TwinApiEvent.VoiceDuration,
      (message) => {
        console.log(message);
      }
    );
    socketRef.current?.addEventListener(TwinApiEvent.UiRequest, (message) => {
      dispatch(setAIAgentTyping(!!message?.keep_spinner));  
      uiRequestHandler(message);
    });
    socketRef.current?.addEventListener(TwinApiEvent.UiResponseAck, (message) =>
      dispatch(updateMessage(message))
    );
    socketRef.current?.addEventListener(TwinApiEvent.AnyOutgoingMessage, () => {
      dispatch(updateSessionTime(Date.now()));
    });
    socketRef.current?.addEventListener(
      TwinApiEvent.AppSettings,
      (message: any) => dispatch(setAppSettings(message))
    );
    socketRef.current?.addEventListener(
      TwinApiEvent.UserSettings,
      (message: any) =>  {
        console.log(message)
        dispatch(setAppSettings(message))
      }
    );
    socketRef.current?.addEventListener(TwinApiEvent.Error, (message: any) => {
      window.dispatchEvent(
        new CustomEvent(TwinAppEvent.onConnectionError, message)
      ),
        setIsOnline(false);
      setIsSocketConnected(false);
    });

    return () => {
      socketRef.current?.removeEventListenerAll();
    };
  }, [msgReceivedListener]);

  const messageAckHandler = (message: { msg: string; label: string }) => {
    if (message.label === "auth_token") {
      dispatch(setAuthToken(message.msg));
      dispatch(setAIAgentTyping(false));
    } else {
      dispatch(
        addMessage({
          payload: message.msg.replace(/\.$/, ""),
          type: "text",
          sender: message.label === "voice_transcript" ? "user" : "ai_agent",
        })
      );
    }
    window.dispatchEvent(new CustomEvent(TwinAppEvent.onScrollToEnd));
  };

  const uiRequestHandler = (message: {
    payload: any;
    message_id: any;
    msg: string;
    label: string;
  }) => {
    message.payload["message_id"] = message?.message_id;

    // Check for Cart List
    const firstChild = message.payload?.children?.[0];

    const hasNoView =
      message.payload?.children?.length === 1 &&
      (firstChild?.comp_type === ComponentTypes.YourCart ||
        firstChild?.comp_type === ComponentTypes.YourList);

    const fullAnimationView =
        message.payload?.children?.length === 1 &&
        (firstChild?.comp_type === ComponentTypes.Animation && 
          firstChild?.is_inside_parent === false);

    if (hasNoView) {
      dispatch(
        updateCartList({
          components: message.payload?.children,
          messageId: message?.message_id,
        })
      );
    }
    else if(fullAnimationView){
      dispatch(
        setAnimation(firstChild)
      );
    } else {
      dispatch(
        addMessage({
          payload: message.payload,
          type: "ui_component",
          sender: "ai_agent",
          messageId: message.message_id,
        })
      );

      setTimeout(() => {
        const allDivs = document.querySelectorAll("#chat > div") ?? [];
        const lastDiv = allDivs[0];
        if (lastDiv) {
          const latestForm = lastDiv.querySelectorAll("form");
          if (latestForm && latestForm.length > 0) {
            const elements = lastDiv.querySelectorAll("input");
            if (elements && elements.length > 0) {
              elements[0]?.focus();
            }
          }
        }
        window.dispatchEvent(new CustomEvent(TwinAppEvent.onScrollToElement));
      }, 100);
    }
  };

  const renderAudioPermissionView = () => {
    return <>
          <AudioAlert ref={audioAlertRef}  socketConnected={socketRef.current.connected}/>
          <SimpleAudioAlert audioSrc={audioSrc} />  
    </>
  }

  return (
  <div style={{ display:'flex'}}>
    <SocketContext.Provider
      value={{
        isOnline,
        changeMode,
        sendMessage,
        sendVoice,
        sendVoiceEnd,
        setNotification,
        changeLocale,
        overrideAuthToken,
        sendUiResponse,
        sendUiComponentChange,
        sendUiComponentQuery,
        sendUiComponentAction,
        sendNotificationCallback,
        setUserSettings,
        reconnect,
        onMsgReceived,
      }}
    >
      {children}
    </SocketContext.Provider>
    {renderAudioPermissionView()}
  </div>
  );
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);

  if (!context) {
    throw new Error("SocketContext must be used inside the SocketProvider");
  }

  return context;
};

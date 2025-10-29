import React from "react";
import {
  render,
  screen,
  fireEvent,
  renderHook,
} from "@testing-library/react";
import {
  SocketContext,
  SocketProvider,
  useSocketContext,
} from "../SocketProvider";
import { Provider } from "react-redux";
import { store } from "../../app/store";
import {  useSelector } from "react-redux";


 
 import { StoreProvider } from "../StoreProvider";
const mockMessage = jest.fn();
const mockReconnect = jest.fn();
const mockUiComponentAction = jest.fn();
const mockUiComponentQuery = jest.fn();
const mockVoiceChunk = jest.fn();
const mockSetMode = jest.fn();
const mockVoiceEnd = jest.fn();
const mockSetLocal = jest.fn();
const mockOverrideQueuryParam = jest.fn();
const mockSendUiComponentChange = jest.fn();
const mockuUResponse = jest.fn();
// Mocking TwinWebsocket

jest.mock("@twin-shared", () => ({
  TwinWebsocket: function () {
    return {
      connect: jest.fn(),
      disconnect: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListenerAll: jest.fn(),
      message: mockMessage,
      voiceChunk: mockVoiceChunk,
      voiceEnd: mockVoiceEnd,
      setMode: mockSetMode,
      overrideQueuryParam: mockOverrideQueuryParam,
      setLocale: mockSetLocal,
      uiComponentAction: mockUiComponentAction,
      uiComponentQuery: mockUiComponentQuery,
      reconnect: mockReconnect,
      uiComponentChange: mockSendUiComponentChange,
      uiResponse: mockuUResponse,
      connected: true, 
    };
  },
  TwinPlatform: {
    Web: "web",
  },
  TwinAppEvent: {
    onAppOnline: "app.online.event",
    onScrollToEnd: "app.scrollTo.end",
    onScrollToElement: "app.scrollTo.element",
    onReconnecting: "app.reconnecting",
    onConnecting: "app.connecting",
    onConnectionError: "app.connection.error",
  },
  TwinApiEvent: {
    Connect: "connect",
    Disconnect: "disconnect",
    Error: "error",
    AppSetting: "app_setting",
    MessageAck: "message_ack",
    VoiceAck: "voice_ack",
    VoiceDuration: "voice_duration",
    UiRequest: "ui_request",
    UiDisplay: "ui_display",
    UiResponse: "ui_response",
    UiResponseAck: "ui_response_ack",
    AnyOutgoingMessage: "any_outgoing_message",
  },
  getOS: jest.fn(() => 'android'), // or 'ios', depending on your test case
  OS: { IOS: 'ios', ANDROID: 'android' }, 
}));
 

// Mock useDispatch and useSelector from Redux
const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useDispatch: () => mockDispatch, 
  useSelector: jest.fn(),
}));

beforeAll(() => {
  global.AudioContext = jest.fn().mockImplementation(() => {
    return { };
  });
});

beforeEach(() => {
  useSelector.mockImplementation((selector) =>
    selector( 
    {
      app: {
        lastActivityTime: Date.now(),
        appSetting: { timeoutInSeconds: 300 },
        authToken: "mockedAuthToken"
      },
      chat: { textChat: "mocked chat" },
       message: {
        isRecordingActive: false, // Mocked state for isRecordingActive
      },
    }
  )
  );
}); 

// Mock the necessary Redux slices
jest.mock("../../features/message/messageSlice", () => ({
  setAIAgentTyping: jest.fn(),
  addMessage: jest.fn(),
}));
jest.mock("../../app/store", () => ({
  useSelector: jest.fn(),
  useAppDispatch: () => jest.fn(),
  store: {
    getState: () => ({
      app: {
        lastActivityTime: Date.now(),
        appSetting: { timeoutInSeconds: 300 },
        authToken: "mockedAuthToken"
      },
      chat: { textChat: "mocked chat" },
       message: {
        isRecordingActive: false, // Mocked state for isRecordingActive
      },
    }),
    dispatch: jest.fn(),
    subscribe: jest.fn(),
  },
}));

describe("SocketProvider", () => {
  it("should call changeMode", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { changeMode, isOnline } = useSocketContext();

      return (
        <div>
          <button onClick={() => changeMode(null)} data-testid="test-btn">
            Voice Message
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockSetMode).toHaveBeenCalledWith(null);
  });

  it("should call sendMessage", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { sendMessage, isOnline } = useSocketContext();

      return (
        <div>
          <button
            onClick={() => sendMessage({ payload: "Hello" })}
            data-testid="send-msg-btn"
          >
            Send Message
          </button>
          {isOnline && <span data-testid="online-status">Online</span>}
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const sendBtn = screen.getByTestId("send-msg-btn");
    expect(sendBtn).toBeInTheDocument();

    fireEvent.click(sendBtn);

    expect(mockMessage).toHaveBeenCalledWith({
      payload: "Hello",
    });
  });

  it("should call sendMessage with \n at the end", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { sendMessage, isOnline } = useSocketContext();

      return (
        <div>
          <button
            onClick={() => sendMessage({ payload: "\n" })}
            data-testid="send-msg-btn"
          >
            Send Message
          </button>
          {isOnline && <span data-testid="online-status">Online</span>}
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const sendBtn = screen.getByTestId("send-msg-btn");
    expect(sendBtn).toBeInTheDocument();

    fireEvent.click(sendBtn);

    expect(mockMessage).toHaveBeenCalledWith({
      payload: "\n",
    });
  });

  it("should call sendVoice", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { sendVoice, isOnline } = useSocketContext();

      return (
        <div>
          <button onClick={() => sendVoice("123", 1)} data-testid="test-btn">
            Voice Message
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockVoiceChunk).toHaveBeenCalledWith("123", 1);
  });

  it("should call changeLocale", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { changeLocale, isOnline } = useSocketContext();

      return (
        <div>
          <button onClick={() => changeLocale(null)} data-testid="test-btn">
            Voice Message
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockSetLocal).toHaveBeenCalledWith(null);
  });

  it("should call overrideAuthToken", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { overrideAuthToken, isOnline } = useSocketContext();

      return (
        <div>
          <button
            onClick={() => overrideAuthToken("123")}
            data-testid="test-btn"
          >
            overrideAuthToken
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockOverrideQueuryParam).toHaveBeenCalled();
  });

  it("should call sendVoiceEnd", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { sendVoiceEnd, isOnline } = useSocketContext();

      return (
        <div>
          <button onClick={() => sendVoiceEnd("123")} data-testid="test-btn">
            Voice Message
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockVoiceEnd).toHaveBeenCalledWith("123");
  });

  it("should call sendVoiceEnd", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { sendUiComponentChange, isOnline } = useSocketContext();

      return (
        <div>
          <button
            onClick={() => sendUiComponentChange("123", "1", null)}
            data-testid="test-btn"
          >
            Message
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockSendUiComponentChange).toHaveBeenCalledWith("123", "1", null);
  });

  it("should call sendVoiceEnd", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { sendUiResponse, isOnline } = useSocketContext();

      return (
        <div>
          <button
            onClick={() => sendUiResponse("123", "1")}
            data-testid="test-btn"
          >
            Message
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockuUResponse).toHaveBeenCalledWith("123", "1");
  });

  it("should call reconnect function correctly", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { isOnline, reconnect } = useSocketContext();

      return (
        <div>
          <button onClick={() => reconnect()} data-testid="reconnect-btn">
            reconnect
          </button>
          {isOnline && <span data-testid="online-status">Online</span>}
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const reconnectBtn = screen.getByTestId("reconnect-btn");
    expect(reconnectBtn).toBeInTheDocument();

    fireEvent.click(reconnectBtn);

    expect(mockReconnect).toHaveBeenCalled();
  });

  it("should call sendUiComponentAction function correctly", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { isOnline, sendUiComponentAction } = useSocketContext();

      return (
        <div>
          <button
            onClick={() => sendUiComponentAction("21212", "1", "", null, null)}
            data-testid="test-btn"
          >
            Action
          </button>
          {isOnline && <span data-testid="online-status">Online</span>}
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockUiComponentAction).toHaveBeenCalledWith("21212", "1", "", null, null);
  });

  it("should call sendUiComponentQuery function correctly", () => {
    // Testing component to use context
    const TestComponent = () => {
      const { sendUiComponentQuery } = useSocketContext();

      return (
        <div>
          <button
            onClick={() => sendUiComponentQuery("123", "1", null, null, "")}
            data-testid="test-btn"
          >
            sendUiComponentQuery
          </button>
        </div>
      );
    };
    render(
      <Provider store={store}>
        <SocketProvider>
          <TestComponent />
        </SocketProvider>
      </Provider>
    );

    const btn = screen.getByTestId("test-btn");
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);

    expect(mockUiComponentQuery).toHaveBeenCalledWith(
      "123",
      "1",
      null,
      null,
      ""
    );
  });
});

// Mock the SocketContext provider
const mockSocketContextValue = {
  sendVoice: jest.fn(),
  sendVoiceEnd: jest.fn(),
};

describe("useSocketContext", () => {
  it("should return the socket context when used inside the SocketProvider", () => {
    // Wrap the hook inside a mocked context provider
    const wrapper = ({ children }: any) => (
      <SocketContext.Provider value={mockSocketContextValue}>
        {children}
      </SocketContext.Provider>
    );

    const { result } = renderHook(() => useSocketContext(), { wrapper });

    // Assert that the hook returns the correct context value
    expect(result.current).toEqual(mockSocketContextValue);
  });
});
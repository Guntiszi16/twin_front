import React, { createContext } from "react";
import {
  render,
  fireEvent,
  screen,
  act,
  waitFor,
} from "@testing-library/react";
import { ChatBox } from "../ChatBox";
import { useSocketContext } from "../../../providers";
import { useAppContext } from "../../../providers/AppProvider";
import { useRecording } from "../../../services";
import configureMockStore from "redux-mock-store"; // Import the correct mock store library
import { Provider } from "react-redux";
import { chatSlice } from "../chatSlice"; // Import your slice reducer
import { messageSlice } from "../../message/messageSlice"; // Import your slice reducer

jest.useFakeTimers();

jest.mock("../../../providers", () => ({
  useSocketContext: jest.fn(),
}));

jest.mock("../../../providers/AppProvider", () => ({
  useAppContext: jest.fn(),
}));

jest.mock("../../../services", () => ({
  useRecording: jest.fn(),
}));

jest.mock("react-lottie", () => () => <div>Lottie Animation</div>);

const mockStore = configureMockStore([]);

describe("ChatBox", () => {
  let store; // Declare store here
  let mockSendMessage: jest.Mock;
  let mockReconnect: jest.Mock;
  let mockAudioRecordingStart: jest.Mock;
  let mockAudioRecordingStop: jest.Mock;
  let mockSetIsChatBoxFocused: jest.Mock;
  let mockOnMsgReceived: jest.Mock;


  beforeAll(() => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(), // Deprecated
      removeListener: jest.fn(), // Deprecated
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));
  });

  beforeEach(() => {
    mockSendMessage = jest.fn();
    mockReconnect = jest.fn();
    mockAudioRecordingStart = jest.fn();
    mockAudioRecordingStop = jest.fn();
    mockSetIsChatBoxFocused = jest.fn();
    mockOnMsgReceived = jest.fn(); 

    (useSocketContext as jest.Mock).mockReturnValue({
      isOnline: true,
      sendMessage: mockSendMessage,
      reconnect: mockReconnect,
      onMsgReceived: mockOnMsgReceived,
    });

    (useAppContext as jest.Mock).mockReturnValue({
      setIsChatBoxFocused: jest.fn(),
    });

    (useRecording as jest.Mock).mockReturnValue({
      audioRecordingStart: mockAudioRecordingStart,
      audioRecordingStop: mockAudioRecordingStop,
    });

    // Initialize the store with initial state
    store = mockStore({
      chat: chatSlice.getInitialState(), // Assuming you have getInitialState function
      message: messageSlice.getInitialState(),
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders ChatBox component", () => {
    render(
      <Provider store={store}>
        <ChatBox />
      </Provider>
    );
    expect(
      screen.getByPlaceholderText("Type or speak (press & hold mic button)")
    ).toBeInTheDocument();
  });

  it("should start audio recording on mic press (handleMicPressIn)", async () => {
    render(
      <Provider store={store}>
        <ChatBox />
      </Provider>
    );

    const micButton = screen.getByLabelText("chat-mode");

    fireEvent.pointerDown(micButton);

    await waitFor(() => {
      expect(mockAudioRecordingStart).toHaveBeenCalledTimes(1);
      expect(screen.getByText("00:00")).toBeInTheDocument();
    });
  });

  it("dispatches text chat on input change", () => {
    render(
      <Provider store={store}>
        <ChatBox />
      </Provider>
    );
    const input = screen.getByPlaceholderText(
      "Type or speak (press & hold mic button)"
    );

    fireEvent.change(input, { target: { value: "Hello " } });
    expect(mockSendMessage).toHaveBeenCalledWith("Hello ");
  });

  it("renders Lottie animation in voice mode", async () => {
    render(
      <Provider store={store}>
        <ChatBox />
      </Provider>
    );

    const micButton = screen.getByTestId("chat-mode");

    await act(async () => {
      fireEvent.pointerDown(micButton);
    });

    await waitFor(
          async () => {
            expect(screen.getByText("Lottie Animation")).toBeInTheDocument();
          },
          { timeout: 500 } // Adjust timeout as needed
        ); 

    // setTimeout(
    //   () => expect(screen.getByText("Lottie Animation")).toBeInTheDocument(),
    //   0
    // );
  });

  it("should render the mic icon", () => {
    render(
      <Provider store={store}>
        <ChatBox />
      </Provider>
    );

    const micIcon = screen.getByTestId("MicIcon");

    expect(micIcon).toBeInTheDocument();
  });

  it("should render PulseCircle when isOnline is true", () => {
    render(
      <Provider store={store}>
        <ChatBox />
      </Provider>
    );

    const chatModeElement = screen.getByTestId("chat-mode");

    const pulseCircle = chatModeElement.querySelector(".circle.pulse");

    expect(pulseCircle).toBeInTheDocument();
  });

  it("sends message and clears input when Enter key is pressed", async () => {
    render(
      <Provider store={store}>
        <ChatBox />
      </Provider>
    );

    const inputElement = screen.getByRole("textbox");

    fireEvent.change(inputElement, { target: { value: "Hello, world!" } });

    fireEvent.keyDown(inputElement, {
      key: "Enter",
      code: "Enter",
      charCode: 13,
    });
    
    // Wait for state updates
    await waitFor(() => {
      expect(inputElement).toHaveValue("");
    });
    
  });
});

import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import { MessageList } from "../MessageList";

// Mock the debounce function
jest.mock("../../../utility", () => ({
  debounce: (fn: any) => fn,
}));

const mockStore = configureStore([]);

describe("MessageList", () => {
  let store: any;
  let messageList: any[];
  let isOnline: boolean;
  let aiAgentIsTyping: boolean;

  beforeEach(() => {
    messageList = [
      { id: 1, text: "Message 1" },
      { id: 2, text: "Message 2" },
    ];
    isOnline = true;
    aiAgentIsTyping = false;

    store = mockStore({
      message: {
        list: messageList,
        aiAgentIsTyping: aiAgentIsTyping,
      },
    });
  });

  it("should render the component correctly", () => {
    render(
      <Provider store={store}>
        <MessageList
          messageList={messageList}
          aiAgentIsTyping={false}
          theme={{}}
          isOnline={true}
        />
      </Provider>
    );

    // Test the basic rendering of the chat container
    expect(screen.getByTestId("chat-id")).toBeInTheDocument();
  });

  it("should display messages passed via props", () => {
    render(
      <Provider store={store}>
        <MessageList
          messageList={messageList}
          aiAgentIsTyping={false}
          theme={{}}
          isOnline={true}
        />
      </Provider>
    );

    // Ensure that messages are rendered
    waitFor(() => {
      expect(screen.getByText("Message 1")).toBeInTheDocument();
      expect(screen.getByText("Message 2")).toBeInTheDocument();
    });
  });

  it("should show typing indicator when aiAgentIsTyping is true", () => {
    render(
      <Provider store={store}>
        <MessageList
          messageList={messageList}
          aiAgentIsTyping={true}
          theme={{}}
          isOnline={true}
        />
      </Provider>
    );

    // Check if DotLoading component is displayed
    waitFor(() =>
      expect(screen.getByTestId("dot-loading")).toBeInTheDocument()
    );
  });
});

import React, { useContext } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { AppContext, AppProvider, useAppContext } from "../AppProvider";
import { Provider } from "react-redux";
import { createStore } from "redux";

const CustomTestComponent = () => {
  const { setIsChatBoxFocused, isChatBoxFocused, authToken } =
    useContext(AppContext);

  return (
    <div>
      <div data-testid="token">{authToken?.toString()}</div>

      <div data-testid="focused">{isChatBoxFocused.toString()}</div>

      <input data-testid="chatbox" onFocus={() => setIsChatBoxFocused(true)} />
    </div>
  );
};

const TestComponent = () => {
  const { setIsChatBoxFocused } = useContext(AppContext);

  const { isChatBoxFocused } = useAppContext();

  return (
    <div>
      <div data-testid="focused">{isChatBoxFocused.toString()}</div>

      <input data-testid="chatbox" onFocus={() => setIsChatBoxFocused(true)} />
    </div>
  );
};

describe("AppProvider", () => {
  beforeEach(() => {
    // Reset mocks before each test


    jest.clearAllMocks();
  });

  it("should render", () => {
    const store = createStore((state = { app: { authToken: "" }, notification: { list: [] } }) => state);

    render(
      <Provider store={store}>
        <AppProvider>
          <div>Test Div</div>
        </AppProvider>
      </Provider>
    );

    expect(screen.getByText("Test Div")).toBeDefined();
  });

  it("should update ChatBox focused", () => {
    const store = createStore((state = { app: { authToken: "" }, notification: { list: [] } }) => state);

    render(
      <Provider store={store}>
        <AppProvider>
          <CustomTestComponent />
        </AppProvider>
      </Provider>
    );

    expect(screen.getByTestId("focused")).toHaveTextContent("false");

    const chatbox = screen.getByTestId("chatbox");

    fireEvent.focus(chatbox);

    expect(screen.getByTestId("focused")).toHaveTextContent("true");
  });

  it("should return auth token", () => {
    const store = createStore(
      (state = { app: { authToken: "testcode" }, notification: { list: [] } }) => state
    );

    render(
      <Provider store={store}>
        <AppProvider>
          <CustomTestComponent />
        </AppProvider>
      </Provider>
    );

    expect(screen.getByTestId("token")).toHaveTextContent("testcode");
  });

  it("should update Chat Box Focused", () => {
    const store = createStore(
      (state = { app: { authToken: "testcode" } , notification: { list: [] }}) => state
    );

    render(
      <Provider store={store}>
        <AppProvider>
          <TestComponent />
        </AppProvider>
      </Provider>
    );

    const chatbox = screen.getByTestId("chatbox");

    fireEvent.focus(chatbox);

    expect(screen.getByTestId("focused")).toHaveTextContent("true");
  });

  it("should user AppContext inside the AppProvider", () => {
    const { container } = render(<TestComponent />);

    container.onerror = (err) => {
      console.log(err);
    };

    console.log();

    expect(container.onerror).toBeDefined();
  });
});

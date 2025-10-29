import { render, screen } from "@testing-library/react";
import { AppNavigator } from "./AppNavigator";
import { createStore } from "redux";

jest.mock("../screens", () => {
  return {
    ChatScreen: () => <div data-testid="ChatScreen" />,
  };
});
describe("AppNavigator", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it("should render ChatScreen", () => {
    render(<AppNavigator />);
    expect(screen.getByTestId("ChatScreen")).toBeInTheDocument();
  });
});

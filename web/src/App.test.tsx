import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App"; // Adjust the import path
import { CombinedContextProvider } from "./providers";
import { AppNavigator } from "./navigation/AppNavigator";

// Mock CombinedContextProvider to ensure it renders its children correctly
jest.mock("./providers", () => ({
  CombinedContextProvider: ({ children }: any) => <>{children}</>,
}));

// Mock AppNavigator to ensure it renders correctly
jest.mock("./navigation/AppNavigator", () => ({
  AppNavigator: () => <div>AppNavigator</div>,
}));

describe("App", () => {
  it("should render AppNavigator within CombinedContextProvider", () => {
    render(<App />);

    // Verify that AppNavigator is rendered
    expect(screen.getByText("AppNavigator")).toBeInTheDocument();
  });
});

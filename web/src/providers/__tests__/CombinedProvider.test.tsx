// CombinedContextProvider.test.tsx
import React from "react";
import { render } from "@testing-library/react";
import { CombinedContextProvider } from "..";

// Mock the providers and modules
jest.mock("../StoreProvider", () => ({
  StoreProvider: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("../SocketProvider", () => ({
  SocketProvider: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("../ThemeProvider", () => ({
  ThemeProvider: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("../AppProvider", () => ({
  AppProvider: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("../ExtraInfoProvider", () => ({
  HotelExtraInfoProvider: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("redux-persist/integration/react", () => ({
  PersistGate: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("../../app/store", () => ({
  persistor: {},
}));

jest.mock("antd", () => ({
  ConfigProvider: ({ children }: any) => <div>{children}</div>,
  theme: {
    compactAlgorithm: {},
  },
}));

describe("CombinedContextProvider", () => {
  it("renders children inside all context providers", () => {
    const { getByText } = render(
      <CombinedContextProvider>
        <div>Test Child</div>
      </CombinedContextProvider>
    );

    // Verify that the child is rendered correctly
    expect(getByText("Test Child")).toBeInTheDocument();
  });
});

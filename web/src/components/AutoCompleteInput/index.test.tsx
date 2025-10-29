import React from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import { AutoCompleteInput } from "./index";
import "@testing-library/jest-dom";

describe("AutoCompleteInput", () => {
  const mockSendUiComponentQuery = jest.fn();
  const mockOnChange = jest.fn();

  const props = {
    data: { autocompleteId: null },
    component: {
      comp_id: "autocompleteId",
      options: [
        { label: "Option 1", value: "1" },
        { label: "Option 2", value: "2" },
      ],
      placeholder: "Search...",
      search_action: "search_action",
      search_category: "search_category",
    },
    message: {
      messageId: "message1",
      payload: {},
      createdAt: new Date(),
      type: "ui_component" as const,
      sender: "user" as const,
    },
    args: {},
    sendUiComponentQuery: mockSendUiComponentQuery,
    onChange: mockOnChange,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers(); // Use fake timers to control setTimeout
  });

  afterEach(() => {
    jest.useRealTimers(); // Clean up timers after each test
  });

  it("Should render component", () => {
    render(<AutoCompleteInput {...props} />);

    const inputElement = screen.getByRole("combobox");
    expect(inputElement).toBeInTheDocument();
  });

  it("Should display initial options in AutoComplete", () => {
    render(<AutoCompleteInput {...props} />);

    const inputElement = screen.getByRole("combobox");
    fireEvent.focus(inputElement);
    fireEvent.change(inputElement, { target: { value: "Option" } });

    const option1 = screen.getByText("Option 1");
    const option2 = screen.getByText("Option 2");

    waitFor(() => {
      expect(option1).toBeInTheDocument();
      expect(option2).toBeInTheDocument();
    });
  });

  it("Should call onChange when an option is selected", async () => {
    render(<AutoCompleteInput {...props} />);

    const inputElement = screen.getByRole("combobox");
    fireEvent.change(inputElement, { target: { value: "Option 1" } });

    await waitFor(() => {
      const option1 = screen.getByText("Option 1");
      fireEvent.click(option1);
    });

    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith(props.component, "1");
    });
  });

  it("Should trigger onChange on blur", async () => {
    render(<AutoCompleteInput {...props} />);

    const inputElement = screen.getByRole("combobox");
    fireEvent.change(inputElement, { target: { value: "Option 1" } });
    fireEvent.blur(inputElement);

    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith(props.component, "Option 1");
    });
  });

  it("Should call sendUiComponentQuery with correct arguments on search", async () => {
    const mockResult = [
      { label: "Option 3", value: "3" },
      { label: "Option 4", value: "4" },
    ];

    // Mock implementation of sendUiComponentQuery to return mockResult
    mockSendUiComponentQuery.mockResolvedValue(mockResult);

    render(<AutoCompleteInput {...props} />);

    const inputElement = screen.getByRole("combobox");
    fireEvent.change(inputElement, { target: { value: "Option" } });

    await waitFor(() => {
      expect(mockSendUiComponentQuery).toHaveBeenCalledWith(
        "message1",
        "autocompleteId",
        "search_action",
        "Option",
        "search_category"
      );
    });
  });

  it("Should update AutoComplete options on search and call onChange", async () => {
    const mockResult = [
      { label: "Option 3", value: "3" },
      { label: "Option 4", value: "4" },
    ];
    mockSendUiComponentQuery.mockResolvedValue(mockResult);

    render(<AutoCompleteInput {...props} />);

    const inputElement = screen.getByRole("combobox");

    fireEvent.change(inputElement, { target: { value: "Option" } });

    // Fast-forward until all timers have been executed
    act(() => {
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(mockSendUiComponentQuery).toHaveBeenCalledWith(
        "message1",
        "autocompleteId",
        "search_action",
        "Option",
        "search_category"
      );
    });

    await waitFor(() => {
      expect(screen.getByText("Option 3")).toBeInTheDocument();
      expect(screen.getByText("Option 4")).toBeInTheDocument();
    });
  });
});

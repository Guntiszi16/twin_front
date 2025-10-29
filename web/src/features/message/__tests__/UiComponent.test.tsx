import { render, fireEvent, waitFor } from "@testing-library/react";
import { UiComponent } from "../UiComponent";
import { useSocketContext } from "../../../providers";
import { ComponentTypes } from "@twin-shared";
import { useDispatch } from "react-redux";

// Mocking the useSocketContext hook
jest.mock("../../../providers", () => ({
  useSocketContext: jest.fn(),
}));

// Mocking Ant Design Form
jest.mock("antd", () => {
  const antd = jest.requireActual("antd");
  const FormMock = ({ children }: any) => <form>{children}</form>;
  FormMock.Item = ({ children }: any) => <div>{children}</div>;
  FormMock.useForm = () => [
    {
      setFieldsValue: jest.fn(),
      getFieldsValue: jest.fn(),
      resetFields: jest.fn(),
    },
  ];

  return {
    ...antd,
    Form: FormMock,
  };
});

// Setting up the mock store
jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
}));

jest.mock("../../../components", () => {
  return {
    TextInput: ({ component, onChange }: any) => (
      <input
        data-testid="text-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    PasswordInput: ({ component, onChange }: any) => (
      <input
        type="password"
        data-testid="password-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    NumberInput: ({ component, onChange }: any) => (
      <input
        type="number"
        data-testid="number-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    RangeSliderInput: ({ component, onChange }: any) => (
      <input
        type="range"
        data-testid="range-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    SwitchInput: ({ component, onChange }: any) => (
      <input
        type="checkbox"
        data-testid="switch-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    SliderInput: ({ component, onChange }: any) => (
      <input
        type="range"
        data-testid="slider-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    DateInput: ({ component, onChange }: any) => (
      <input
        type="date"
        data-testid="date-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    DateRangeInput: ({ component, onChange }: any) => (
      <input
        type="date-range"
        data-testid="date-range-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    TimeInput: ({ component, onChange }: any) => (
      <input
        type="time"
        data-testid="time-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    TimeRangeInput: ({ component, onChange }: any) => (
      <input
        type="time-range"
        data-testid="time-range-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    SelectInput: ({ component, onChange }: any) => (
      <input
        type="select"
        data-testid="select-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    MultiSelectInput: ({ component, onChange }: any) => (
      <input
        type="select"
        data-testid="select-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    FileInput: ({ component, onChange }: any) => (
      <input
        type="file"
        data-testid="file-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    RadioInput: ({ component, onChange }: any) => (
      <input
        type="radio"
        data-testid="radio-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    RadioButtonInput: ({ component, onChange }: any) => (
      <input
        type="radio-button"
        data-testid="radio-button-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    AutoCompleteInput: ({ component, onChange }: any) => (
      <input
        type="auto-complete"
        data-testid="auto-complete-input"
        value={component.value}
        onChange={onChange}
      />
    ),
    Label: () => <label data-testid="label">label View</label>,
    List: () => <label data-testid="list">List View</label>,
    Dropdown: () => <label data-testid="drop-down">Dropdown View</label>,
    Image: () => <img data-testid="image" />,
    Tooltip: () => <label data-testid="tooltip">Tooltip View</label>,
    Row: () => <label data-testid="row">Row View</label>,
    InputWrapper: () => (
      <label data-testid="input-wrapper">InputWrapper View</label>
    ),
    HotelSummary: () => (
      <div data-testid="hotel-summary-view">HotelSummary View</div>
    ),
    FlightSummary: () => (
      <div data-testid="flight-summary-view">FlightSummary View</div>
    ),
    FlightMultiSegment: () => (
      <div data-testid="flight-multi-segment-view">FlightMultiSegment View</div>
    ),
    FlightSegment: () => (
      <div data-testid="flight-segment-view">FlightSegment View</div>
    ),
    HotelRoom: () => <div data-testid="hotel-room-view">HotelRoom View</div>,
    HtmlView: () => <div data-testid="html-view">HTML View</div>,
    HotelTravelListSummary: () => (
      <div data-testid="hotel-summary">HotelTravelListSummary View</div>
    ),
    FlightTravelListSummary: () => (
      <div data-testid="flight-summary">FlightSummaryTravelList View</div>
    ),
    SubmitButton: () => <button data-testid="submit-button">Submit</button>,
    ActionButton: () => (
      <button data-testid="action-button">ActionButton</button>
    ),
    Unknown: () => <div data-testid="unknown-component">Unknown</div>,
  };
});

describe("UiComponent", () => {
  const mockDispatch = jest.fn();
  const mockSendUiResponse = jest.fn();
  const mockSendUiComponentChange = jest.fn();
  const mockMessage = {
    messageId: "123",
    payload: {
      comp_type: ComponentTypes.Form,
      children: [
        {
          comp_id: "text-input-id",
          comp_type: ComponentTypes.TextInput,
          value: "Initial value",
        },
      ],
    },
  };

  beforeEach(() => {
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
    (useSocketContext as jest.Mock).mockReturnValue({
      sendUiResponse: mockSendUiResponse,
      sendUiComponentChange: mockSendUiComponentChange,
    });

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: jest.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(), // Deprecated
        removeListener: jest.fn(), // Deprecated
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("TextInput", () => {
    it("should render TextInput component correctly", () => {
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("text-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on TextInput
      fireEvent.change(getByTestId("text-input"), {
        target: { value: "New value" },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("PasswordInput", () => {
    it("should render PasswordInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "password-input-id",
              comp_type: ComponentTypes.PasswordInput,
              value: "Initial value",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("password-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "password-input-id",
              comp_type: ComponentTypes.PasswordInput,
              value: "Initial value",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on PasswordInput
      fireEvent.change(getByTestId("password-input"), {
        target: { value: "New value" },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("NumberInput", () => {
    it("should render NumberInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "number-input-id",
              comp_type: ComponentTypes.NumberInput,
              value: "123",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("number-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "number-input-id",
              comp_type: ComponentTypes.NumberInput,
              value: "123",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on NumberInput
      fireEvent.change(getByTestId("number-input"), {
        target: { value: "123" },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("RangeSliderInput", () => {
    it("should render RangeSliderInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "range-input-id",
              comp_type: ComponentTypes.RangeSliderInput,
              value: "2",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("range-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "range-input-id",
              comp_type: ComponentTypes.RangeSliderInput,
              value: "2",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on RangeSliderInput
      fireEvent.change(getByTestId("range-input"), {
        target: { value: "2" },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("SliderInput", () => {
    it("should render SliderInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "slider-input-id",
              comp_type: ComponentTypes.SliderInput,
              value: "2",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("slider-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "slider-input-id",
              comp_type: ComponentTypes.SliderInput,
              value: "2",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on SliderInput
      fireEvent.change(getByTestId("slider-input"), {
        target: { value: "2" },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("SwitchInput", () => {
    it("should render SwitchInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "switch-input-id",
              comp_type: ComponentTypes.SwitchInput,
              value: true,
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("switch-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "switch-input-id",
              comp_type: ComponentTypes.SwitchInput,
              value: true,
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on SwitchInput
      fireEvent.click(getByTestId("switch-input"));

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("DateInput", () => {
    it("should render DateInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "date-input-id",
              comp_type: ComponentTypes.DateInput,
              value: "2024-01-01",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("date-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "date-input-id",
              comp_type: ComponentTypes.DateInput,
              value: "2024-01-01",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on DateInput
      fireEvent.change(getByTestId("date-input"), {
        target: { value: "2024-02-02" },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("Unknown", () => {
    it("should render Unknown component for unknown component types in children array", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "unknown-id",
              comp_type: "input:UnknownComponent",
            },
          ],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("unknown-component")).toBeTruthy();
    });

    it("should render Unknown component for unknown component types", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: "UnknownComponent",
          comp_id: "unknown-id",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("unknown-component")).toBeTruthy();
    });
  });

  describe("SubmitButton", () => {
    it("should call sendUiResponse on form submit", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "text-input-id",
              comp_type: ComponentTypes.TextInput,
              value: "Initial value",
            },
            {
              comp_id: "button",
              comp_type: ComponentTypes.SubmitButton,
            },
          ],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger form submission
      fireEvent.click(getByTestId("submit-button"));

      // Expect sendUiResponse to have been called
      waitFor(() =>
        expect(mockSendUiResponse).toHaveBeenCalledWith("123", {
          "text-input-id": "Initial value",
        })
      );
    });
  });

  describe("ActionButton", () => {
    it("should call sendUiResponse on form submit", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "text-input-id",
              comp_type: ComponentTypes.TextInput,
              value: "Initial value",
            },
            {
              comp_id: "button",
              comp_type: ComponentTypes.ActionButton,
            },
          ],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger form submission
      fireEvent.click(getByTestId("action-button"));

      // Expect sendUiResponse to have been called
      waitFor(() =>
        expect(mockSendUiResponse).toHaveBeenCalledWith("123", {
          "text-input-id": "Initial value",
        })
      );
    });
  });

  describe("Image", () => {
    it("should render Image", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Image,
          comp_id: "Image",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("image")).toBeTruthy();
    });
  });

  describe("List", () => {
    it("should render List", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.List,
          comp_id: "List",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("list")).toBeTruthy();
    });
  });

  describe("DropDown", () => {
    it("should render DropDown", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.DropDown,
          comp_id: "DropDown",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("drop-down")).toBeTruthy();
    });
  });

  describe("Row", () => {
    it("should render Row", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Row,
          comp_id: "Row",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("row")).toBeTruthy();
    });
  });

  describe("Tooltip", () => {
    it("should render Tooltip", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Tooltip,
          comp_id: "Tooltip",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("tooltip")).toBeTruthy();
    });
  });

  describe("Label", () => {
    it("should render Label", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Label,
          comp_id: "Label",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("label")).toBeTruthy();
    });
  });

  describe("FlightSummary", () => {
    it("should render Flight summary View", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.FlightSummary,
          comp_id: "FlightSummary",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("flight-summary-view")).toBeTruthy();
    });
  });

  describe("FlightSegment", () => {
    it("should render Flight Multi Segment View", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.FlightSegment,
          comp_id: "FlightSegment",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("flight-segment-view")).toBeTruthy();
    });
  });

  describe("FlightMultiSegment", () => {
    it("should render Flight Multi Segment View", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.FlightMultiSegment,
          comp_id: "FlightMultiSegment",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("flight-multi-segment-view")).toBeTruthy();
    });
  });

  describe("HotelSummary", () => {
    it("should render Hotel Summary View", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.HotelSummary,
          comp_id: "HotelSummary",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("hotel-summary-view")).toBeTruthy();
    });
  });

  describe("HotelRoom", () => {
    it("should render Hotel Room View", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.HotelRoom,
          comp_id: "HotelRoom",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("hotel-room-view")).toBeTruthy();
    });
  });

  describe("FlightSummaryTravelList", () => {
    it("should render Hotel Summary list", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.FlightSummaryTravelList,
          comp_id: "FlightSummaryTravelList",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("flight-summary")).toBeTruthy();
    });
  });

  describe("HotelSummaryTravelList", () => {
    it("should render Hotel Summary list", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.HotelSummaryTravelList,
          comp_id: "HotelSummaryTravelList",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("hotel-summary")).toBeTruthy();
    });
  });

  describe("HTMLView", () => {
    it("should render HTML View", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.HTMLView,
          comp_id: "HTMLView",
          children: [],
        },
      };

      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("html-view")).toBeTruthy();
    });
  });

  describe("YourCart", () => {
    it("should not render", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "YourCart",
              comp_type: ComponentTypes.YourCart,
            },
          ],
        },
      };

      const { container } = render(<UiComponent message={mockMessage} />);

      expect(container.querySelector("form")).toBeTruthy();
      expect(container.querySelector("form").children.length).toBe(0);
    });
  });

  describe("YourList", () => {
    it("should not render", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "YourList",
              comp_type: ComponentTypes.YourList,
            },
          ],
        },
      };

      const { container } = render(<UiComponent message={mockMessage} />);

      expect(container.querySelector("form")).toBeTruthy();
      expect(container.querySelector("form").children.length).toBe(0);
    });
  });

  describe("DateRangeInput", () => {
    it("should render DateRangeInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "date-range-input-id",
              comp_type: ComponentTypes.DateRangeInput,
              value: ["2024-08-14T00:00:00Z", "2024-08-24T00:00:00Z"],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("date-range-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "date-range-input-id",
              comp_type: ComponentTypes.DateRangeInput,
              value: ["2024-08-14T00:00:00Z", "2024-08-24T00:00:00Z"],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on DateRangeInput
      fireEvent.change(getByTestId("date-range-input"), {
        target: { value: ["2024-08-14T00:00:00Z", "2024-08-24T00:00:00Z"] },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("TimeInput", () => {
    it("should render TimeInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "time-input-id",
              comp_type: ComponentTypes.TimeInput,
              value: "2024-08-22T12:00:00Z",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("time-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "time-input-id",
              comp_type: ComponentTypes.TimeInput,
              value: "2024-08-22T12:00:00Z",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on TimeInput
      fireEvent.change(getByTestId("time-input"), {
        target: { value: "2024-08-22T12:00:00Z" },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("TimeRangeInput", () => {
    it("should render TimeRangeInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "time-range-input-id",
              comp_type: ComponentTypes.TimeRangeInput,
              value: ["2024-08-22T06:00:00Z", "2024-08-22T12:00:00Z"],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("time-range-input")).toBeTruthy();
    });

    it("should dispatch updateFormData when data changes", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "time-range-input-id",
              comp_type: ComponentTypes.TimeRangeInput,
              value: ["2024-08-22T06:00:00Z", "2024-08-22T12:00:00Z"],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      // Trigger onChange event on TimeRangeInput
      fireEvent.change(getByTestId("time-range-input"), {
        target: { value: ["2024-08-22T06:00:00Z", "2024-08-22T12:00:00Z"] },
      });

      // Expect the dispatch to update the form data
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  describe("SelectInput", () => {
    it("should render SelectInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "select-input-id",
              comp_type: ComponentTypes.SelectInput,
              value: "Initial value",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("select-input")).toBeTruthy();
    });
  });

  describe("MultiSelectInput", () => {
    it("should render MultiSelectInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "select-input-id",
              comp_type: ComponentTypes.MultiSelectInput,
              value: "Initial value",
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("select-input")).toBeTruthy();
    });
  });

  describe("FileInput", () => {
    it("should render FileInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "file-input-id",
              comp_type: ComponentTypes.FileInput,
              value: [],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("file-input")).toBeTruthy();
    });
  });

  describe("RadioInput", () => {
    it("should render RadioInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "radio-input-id",
              comp_type: ComponentTypes.RadioInput,
              value: [],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("radio-input")).toBeTruthy();
    });
  });

  describe("RadioButtonInput", () => {
    it("should render RadioButtonInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "radio-button-input-id",
              comp_type: ComponentTypes.RadioButtonInput,
              value: [],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("radio-button-input")).toBeTruthy();
    });
  });

  describe("AutoCompleteInput", () => {
    it("should render AutoCompleteInput component correctly", () => {
      const mockMessage = {
        messageId: "123",
        payload: {
          comp_type: ComponentTypes.Form,
          children: [
            {
              comp_id: "auto-complete-input-id",
              comp_type: ComponentTypes.AutoCompleteInput,
              value: [],
            },
          ],
        },
      };
      const { getByTestId } = render(<UiComponent message={mockMessage} />);

      expect(getByTestId("auto-complete-input")).toBeTruthy();
    });
  });
});

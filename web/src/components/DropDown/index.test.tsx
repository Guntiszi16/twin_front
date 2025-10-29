import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dropdown } from "./index";
import { AntdIcon } from "../AntdIcon";

jest.mock("../AntdIcon", () => ({
  AntdIcon: ({ type }) => <span data-testid="icon">{type}</span>,
}));

describe("Dropdown", () => {
  const renderMock = (content) => <div>{content}</div>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders correctly with header and content", () => {
    const componentMock = {
      header: "Test Header",
      content: "Test Content",
      ui_args: {
        web: { backgroundColor: "lightgray" },
      },
    };

    render(<Dropdown component={componentMock} render={renderMock} />);

    expect(screen.getByText("Test Header")).toBeInTheDocument();
    expect(screen.queryByText("Test Content")).toBeInTheDocument();
  });

  it("should not render the content when collapsed", () => {
    const componentMock = {
      header: "Test Header",
      content: "",
      ui_args: {
        web: { backgroundColor: "lightgray" },
      },
    };

    render(<Dropdown component={componentMock} render={renderMock} />);

    expect(screen.queryByText("Test Content")).toBeNull();
  });

  it("should toggle the expanded state on click", () => {
    const componentMock = {
      header: "Test Header",
      content: "Test Content",
      ui_args: {
        web: { backgroundColor: "lightgray" },
      },
    };

    render(<Dropdown component={componentMock} render={renderMock} />);

    const dropdownIcon = screen.getByTestId("icon");
    // Initially collapsed
    expect(dropdownIcon).toHaveTextContent("CaretRightFilled");

    // Expand
    fireEvent.click(dropdownIcon);
    expect(dropdownIcon).toHaveTextContent("CaretDownFilled");

    // Collapse
    fireEvent.click(dropdownIcon);
    expect(dropdownIcon).toHaveTextContent("CaretRightFilled");
  });
});

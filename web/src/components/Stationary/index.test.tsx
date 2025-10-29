import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Stationary } from "./index";
import { StationaryActionType, StationaryPositionType } from "@twin-shared";

jest.mock("../AntdIcon", () => ({
  AntdIcon: ({ type }: { type: string }) => <div>{type}</div>,
}));

jest.mock("../../features/message/UiComponent", () => ({
  UiComponent: ({ message_id, message }: any) => (
    <div>
      Mock UiComponentMessage with id {message_id}, payload:{" "}
      {JSON.stringify(message.payload)}
    </div>
  ),
}));

describe("Stationary", () => {
  const mockComponent = {
    header: "Test Header",
    content: "Test Content",
    action: StationaryActionType.SHOW,
    position: StationaryPositionType.TOP_LEFT,
    message_id: "1",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("Should not render anything when action is HIDE", () => {
    const hiddenComponent = {
      ...mockComponent,
      action: StationaryActionType.HIDE,
    };

    const { container } = render(
      <Stationary component={hiddenComponent} iconname="TestIcon" />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("Should render correctly when position is TOP_RIGHT", () => {
    const componentWithDifferentPosition = {
      ...mockComponent,
      position: StationaryPositionType.TOP_RIGHT,
    };

    const { container } = render(
      <Stationary
        component={componentWithDifferentPosition}
        iconname="TestIcon"
      />
    );

    const stationaryDiv = container.firstChild;
    expect(stationaryDiv).toHaveClass(
      "fixed top-1 lg:right-HORIZONTAL_MARGIN md:right-[10%] right-[5%] z-[2]"
    );
  });

  it("Should render correctly when position is TOP_LEFT", () => {
    const componentWithDifferentPosition = {
      ...mockComponent,
      position: StationaryPositionType.TOP_LEFT,
    };

    const { container } = render(
      <Stationary
        component={componentWithDifferentPosition}
        iconname="TestIcon"
      />
    );

    const stationaryDiv = container.firstChild;
    expect(stationaryDiv).toHaveClass(
      "fixed top-1 lg:left-HORIZONTAL_MARGIN md:left-[10%] left-[5%] z-[2]"
    );
  });

  it("Should not render anything when position is invalid", () => {
    const hiddenComponent = { ...mockComponent, position: "INVALID_POSITION" };

    const { container } = render(
      <Stationary component={hiddenComponent} iconname="TestIcon" />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("Should toggle expanded state when clicked", async () => {
    render(<Stationary component={mockComponent} iconname="TestIcon" />);

    const icon = screen.getByText("TestIcon");
    expect(icon).toBeInTheDocument();

    // Click parent container (the one with onClick)
    const iconContainer = icon.parentElement!; // clickable div
    fireEvent.click(iconContainer);
    await waitFor(() => {
      const collapseEl = screen.getByText("Mock UiComponentMessage with id 1, payload: \"Test Header\"")
        .closest(".ReactCollapse--collapse");
      expect(collapseEl).toHaveStyle("height: auto");
    });

    const collapseIcon = screen.getByText("CaretDownFilled").closest("div");

    // Click to collapse
    fireEvent.click(collapseIcon!);

    // Check if the element is still present but hidden (height = 0)
    await waitFor(() => {
      const collapseElement = screen
        .getByText("Mock UiComponentMessage with id 1, payload: \"Test Header\"")
        .closest(".ReactCollapse--collapse");
      expect(collapseElement).toHaveStyle("height: 0px");
    });
  });

  it("Should have the correct background color when iconname is 'ShoppingCart'", () => {
    render(<Stationary component={mockComponent} iconname="ShoppingCart" />);

    const iconContainer = screen.getByText("ShoppingCart").parentElement;

    expect(iconContainer).toHaveStyle("background-color: rgb(20, 136, 152)");
  });
});

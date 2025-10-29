import { render } from "@testing-library/react";
import { Tooltip } from "./index";
import { Tooltip as AntdTooltip } from "antd";

const mockRender = jest.fn((child) => (
  <div key={child.id}>{child.content}</div>
));

const mockComponent = {
  id: "tooltip-test",
  title: "Tooltip Title",
  trigger: "hover",
  placement: "top",
  children: [
    { id: "child-1", content: "Child 1" },
    { id: "child-2", content: "Child 2" },
  ],
  ui_args: {
    web: {
      color: "blue",
      className: "custom-class",
    },
  },
};

describe("Tooltip", () => {
  beforeEach(() => {
    mockRender.mockClear();
  });

  it("should render the component without crashing", () => {
    const { container } = render(
      <Tooltip component={mockComponent} render={mockRender} />
    );

    expect(container).toBeInTheDocument();
  });

  it("should render all child components using the render function", () => {
    render(<Tooltip component={mockComponent} render={mockRender} />);

    expect(mockRender).toHaveBeenCalledTimes(mockComponent.children.length);
    expect(mockRender).toHaveBeenCalledWith(mockComponent.children[0]);
    expect(mockRender).toHaveBeenCalledWith(mockComponent.children[1]);
  });
});

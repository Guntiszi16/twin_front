// import React from "react";
import { render } from "@testing-library/react";
import { AntdIcon } from "./index";

// Mock the icons to simplify testing
jest.mock("@ant-design/icons", () => ({
  ArrowRightOutlined: (props) => <svg {...props}>Outlined</svg>,
  ArrowRightFilled: (props) => <svg {...props}>Filled</svg>,
  ArrowRightTwoTone: (props) => <svg {...props}>TwoTone</svg>,
}));

describe("AntdIcon", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render the outlined icon when type is valid", () => {
    const iconType = "arrow-right";

    const { container } = render(<AntdIcon type={iconType} />);
    const svgElement = container.querySelector("svg");

    expect(svgElement.textContent).toBe("Outlined");
  });

  it("should render null when the icon type does not exist", () => {
    const iconType = "non-existent-icon";

    const { container } = render(<AntdIcon type={iconType} />);
    const firstChild = container.firstChild;

    expect(firstChild).toBeNull();
  });
});

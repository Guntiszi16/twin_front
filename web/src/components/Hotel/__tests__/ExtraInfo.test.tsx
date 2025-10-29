import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { ExtraInfo } from "../ExtraInfo";

describe("ExtraInfo", () => {
  it("Should not render anything when info is null", () => {
    const { container } = render(<ExtraInfo info={null} />);

    expect(container.firstChild).toBeNull();
  });

  it("should render keys and array values correctly", () => {
    const info = {
      Feature1: ["Value1", "Value2"],
      Feature2: ["Value3", "Value4"],
    };
    render(<ExtraInfo info={info} />);

    expect(screen.getByText("Feature1")).toBeInTheDocument();
    expect(screen.getByText("✓ Value1")).toBeInTheDocument();
    expect(screen.getByText("✓ Value2")).toBeInTheDocument();
    expect(screen.getByText("Feature2")).toBeInTheDocument();
    expect(screen.getByText("✓ Value3")).toBeInTheDocument();
    expect(screen.getByText("✓ Value4")).toBeInTheDocument();
  });
});

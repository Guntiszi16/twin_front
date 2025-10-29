import { render } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { Label } from "./index";

describe("Label", () => {
  it("Should render nothing when text is not provided", () => {
    const componentMock = {
      fontSize: "10px",
      fontStyle: "bold",
      text: "",
    };

    const { container } = render(<Label component={componentMock} />);

    expect(container.firstChild).toBeNull();
  });

  it("Should render with bold font style", () => {
    const componentMock = {
      fontSize: "10px",
      fontStyle: "bold",
      text: "Bold text",
    };

    const { getByText } = render(<Label component={componentMock} />);

    const label = getByText("Bold text");

    expect(label).toBeInTheDocument();
    expect(label).toHaveClass("font-bold");
  });

  it("Should render with italic font style", () => {
    const componentMock = {
      fontSize: "10px",
      fontStyle: "italic",
      text: "Italic text",
    };

    const { getByText } = render(<Label component={componentMock} />);

    const label = getByText("Italic text");

    expect(label).toBeInTheDocument();
    expect(label).toHaveClass("italic");
  });

  it("Should render with normal font style", () => {
    const componentMock = {
      fontSize: "10px",
      fontStyle: "normal",
      text: "Normal text",
    };

    const { getByText } = render(<Label component={componentMock} />);

    const label = getByText("Normal text");

    expect(label).toBeInTheDocument();
    expect(label).toHaveClass("not-italic");
  });

  it("Should render with 1st element when give array of font styles", () => {
    const componentMock = {
      fontSize: "10px",
      fontStyle: ["italic", "bold", "normal"],
      text: "1st element font style",
    };

    const { getByText } = render(<Label component={componentMock} />);

    const label = getByText("1st element font style");

    expect(label).toBeInTheDocument();
    expect(label).toHaveClass("italic");
  });

  it("should handle no font style", () => {
    const componentMock = {
      fontSize: "10px",
      fontStyle: "",
      text: "No Font Style",
    };

    const { getByText } = render(<Label component={componentMock} />);

    const label = getByText("No Font Style");

    expect(label).toBeInTheDocument();
    expect(label).not.toHaveClass("font-bold");
    expect(label).not.toHaveClass("italic");
    expect(label).not.toHaveClass("not-italic");
  });
});

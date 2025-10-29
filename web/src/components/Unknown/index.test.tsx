import { render } from "@testing-library/react";
import { Unknown } from "./index";

describe("Unknown", () => {
  const mockComponent = { id: "test-component", name: "Test Component" };

  it("should render with the correct styles", () => {
    const { container } = render(<Unknown component={mockComponent} />);

    const divElement = container.firstChild;

    expect(divElement).toHaveClass(
      "bg-red-500",
      "text-white",
      "p-4",
      "text-base"
    );
  });

  it("Should have render the component as Json", () => {
    const { getByText } = render(<Unknown component={mockComponent} />);

    const jsonString = JSON.stringify(mockComponent, null, 2);

    // Custom matcher function to handle the multi-line text
    const normalizeText = (text) => text.replace(/\s+/g, " ").trim();

    expect(
      getByText(
        (content, element) =>
          normalizeText(content) === normalizeText(jsonString)
      )
    ).toBeInTheDocument();
  });
});

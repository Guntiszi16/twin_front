import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { HtmlView } from "./index";

describe("ImageBackground", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it("should render", () => {
    render(<HtmlView htmlContent={<div />} key={"test"} />);

    const image = screen.getByTestId("html-view");
    expect(image).toBeDefined();
  });
});

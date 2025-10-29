import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { ImageBackground } from "./index";

describe("ImageBackground", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it("should render", () => {
    render(<ImageBackground />);

    const image = screen.getByTestId("background-image");
    expect(image).toBeDefined();

    const testImage = document.querySelector("img") as HTMLImageElement;
    expect(testImage.src).toMatch(
      "data:image/png;base64,"
    );
  });

  it("should render with children", () => {
    render(<ImageBackground Children={<div>children element</div>} />);

    const image = screen.getByText("children element");
    expect(image).toBeDefined();
  });

  it("should resize to mobile and still load image", () => {
    window.innerWidth = 500;

    render(<ImageBackground Children={<div>children element</div>} />);

    const image = screen.getByTestId("background-image");
    expect(image).toBeDefined();

    const testImage = document.querySelector("img") as HTMLImageElement;
    // expect(testImage.src).toBe(
    //   "http://localhost/background_image_marine_1080_1920.png"
    // );
  });
});

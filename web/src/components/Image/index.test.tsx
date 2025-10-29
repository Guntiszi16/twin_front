import { render } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { Image } from "./index";

describe("Image", () => {
  const imageList = [
    { id: "image1", src: "../../assets/images/flight.png", alt: "First image" },
    {
      id: "image2",
      src: "../../assets/images/reload.png",
      alt: "Second image",
    },
    {
      id: "image3",
      src: "../../assets/images/background.jpeg",
      alt: "Third image",
    },
  ];

  it("Should render images with unique keys when used in a list", () => {
    const { getByAltText } = render(
      <>
        {imageList.map((img) => (
          <Image key={img.id} component={img} />
        ))}
      </>
    );

    const firstImg = getByAltText("First image");
    const secondImg = getByAltText("Second image");

    expect(firstImg).toBeInTheDocument();
    expect(secondImg).toBeInTheDocument();
    expect(firstImg).toHaveAttribute("src", "../../assets/images/flight.png");
    expect(secondImg).toHaveAttribute("src", "../../assets/images/reload.png");
  });

  it("Should render image with given styles", () => {
    const { getByAltText } = render(<Image component={imageList[2]} />);
    const imgElement = getByAltText("Third image");

    expect(imgElement).toBeInTheDocument();
    expect(imgElement).toHaveStyle("max-width: 100%");
    expect(imgElement).toHaveStyle("max-height: 100%");
  });
});

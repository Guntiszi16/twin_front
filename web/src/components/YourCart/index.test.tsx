import { render } from "@testing-library/react";
import { YourCart } from "./index";
import { Stationary } from "../Stationary/index";

// jest.mock("../Stationary/index.tsx", () => {
//   return jest.fn(() => <div>Mocked Stationary</div>);
// });

jest.mock("../Stationary/index", () => ({
  Stationary: jest.fn(() => <div>Mocked Stationary</div>),
}));

describe("YourCart", () => {
  const mockComponent = { id: "test-component", name: "Test Component" };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render without crashing", () => {
    const { container } = render(<YourCart component={mockComponent} />);

    expect(container).toBeInTheDocument();
  });

  it("should pass correct props to Stationary", () => {
    render(<YourCart component={mockComponent} />);

    expect(Stationary).toHaveBeenCalledWith(
      {
        component: {
          id: "test-component",
          name: "Test Component",
        },
        iconname: "ShoppingCart",
      },
      {}
    );
  });
});

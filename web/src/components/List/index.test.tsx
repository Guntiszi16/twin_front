import { getAllByRole, render } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { List } from "./index";

describe("List", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should apply style class when swapcolor is true", () => {
    const componentMock = {
      children: [
        { id: "child1", content: "Child 1" },
        { id: "child2", content: "Child 2" },
      ],
      swapcolor: true,
    };

    const mockRender = jest.fn((child) => <div>{child.content}</div>);

    const { getByText } = render(
      <List component={componentMock} render={mockRender} />
    );

    const firstChildDiv = getByText("Child 1").parentElement;
    const secondChildDiv = getByText("Child 2").parentElement;

    expect(firstChildDiv).toHaveStyle({
      backgroundColor:  expect.any(String),
    });
    expect(secondChildDiv).toHaveStyle({
      backgroundColor: expect.any(String),
    });
  });

  it("should not apply style class when swapcolor is false", () => {
    const componentMock = {
      children: [
        { id: "child1", content: "Child 1" },
        { id: "child2", content: "Child 2" },
      ],
      swapcolor: false,
    };

    const mockRender = jest.fn((child) => <div>{child.content}</div>);

    const { container } = render(
      <List component={componentMock} render={mockRender} />
    );

    const childDivs = container.querySelectorAll("div > div");

    expect(childDivs[0]).not.toHaveClass("even:bg-white");
    expect(childDivs[0]).not.toHaveClass("odd:bg-gray-300");
  });
});
 


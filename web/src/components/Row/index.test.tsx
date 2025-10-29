import { fireEvent, getByTestId, render, screen } from "@testing-library/react";
import { Row } from "./index";
import "@testing-library/jest-dom";

describe("Row", () => {
  const renderMock = jest.fn((child) => <div>{child.id}</div>);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("Should render Row component correctly", () => {
    const component = { id: "1", children: [] };

    render(<Row component={component} render={renderMock} />);

    expect(renderMock).not.toHaveBeenCalled();
  });

  it("Should apply background color and justifyContent from component prop", () => {
    const component = {
      id: "1",
      backgroundColor: "red",
      justifyContent: "center",
      children: [],
    };
    const { container } = render(
      <Row component={component} render={renderMock} />
    );

    expect(container.firstChild).toHaveStyle("background-color: red");
    expect(container.firstChild).toHaveStyle("justifyContent: center");
  });

  it("Should calculate width of children based on flex values", () => {
    const component = {
      id: "1",
      justifyContent: "none",
      children: [{ id: "child1" }, { id: "child2" }],
      children_flex: [3, 2],
    };

    render(<Row component={component} render={renderMock} />);

    const childElement1 = screen.getByTestId("child-0");
    const childElement2 = screen.getByTestId("child-1");

    expect(childElement1).toHaveStyle("width: 60%;");
    expect(childElement2).toHaveStyle("width: 40%;");
  });

  it("sets first child to 100% width when totalFlex is 0", () => {
    const component = {
      id: "1",
      justifyContent: "none",
      children: [{ id: "child1" }],
      children_flex: [],
    };

    render(<Row component={component} render={renderMock} />);

    const childElement = screen.getByTestId("child-0");
    expect(childElement).toHaveStyle("flex: 1;");
    expect(childElement).toHaveClass("w-full");
  });
});

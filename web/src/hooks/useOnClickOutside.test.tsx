import { render, fireEvent } from "@testing-library/react";
import { useRef } from "react";
import { useOnClickOutside } from "./useOnClickOutside"; // Adjust the path as needed

const TestComponent = ({ onOutsideClick }) => {
  const ref = useRef();
  useOnClickOutside(ref, onOutsideClick);

  return (
    <div>
      <div ref={ref} data-testid="inside-element">
        Inside Element
      </div>
      <div data-testid="outside-element">Outside Element</div>
    </div>
  );
};

describe("useOnClickOutside", () => {
  it("should call onOutsideClick when clicking outside the ref element", () => {
    const handleOutsideClick = jest.fn();
    const { getByTestId } = render(
      <TestComponent onOutsideClick={handleOutsideClick} />
    );

    // Simulate clicking outside
    fireEvent.mouseDown(getByTestId("outside-element"));

    expect(handleOutsideClick).toHaveBeenCalledTimes(1);
  });

  it("should not call onOutsideClick when clicking inside the ref element", () => {
    const handleOutsideClick = jest.fn();
    const { getByTestId } = render(
      <TestComponent onOutsideClick={handleOutsideClick} />
    );

    // Simulate clicking inside
    fireEvent.mouseDown(getByTestId("inside-element"));

    expect(handleOutsideClick).not.toHaveBeenCalled();
  });
});

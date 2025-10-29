import { fireEvent, render, screen } from "@testing-library/react";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";
import { SwitchInput } from "./index";

describe("TextInput", () => {
    const mockOnChange = jest.fn();
    const mockData = { "text-input-1": true };
    const mockComponent = { comp_id: "text-input-1"};

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("Should render the SwitchInput component with the correct inputs", () => {

        const { getByRole } = render(
            <SwitchInput
                data={mockData}
                component={mockComponent}
                args={{}}
                onChange={mockOnChange}
            />
        );

        const switchElement = getByRole("switch");
        expect(switchElement).toBeInTheDocument();
        expect(switchElement.querySelector(".anticon-check")).toBeInTheDocument();
    });

    it("Should call onChange when value is change", () =>{
        const mockOnChange = jest.fn();

        const { getByRole } = render(
            <SwitchInput
              data={mockData}
              component={mockComponent}
              args={{}}
              onChange={mockOnChange}
            />
        );

        const switchElement = getByRole("switch");
        
        fireEvent.click(switchElement);
        expect(mockOnChange).toHaveBeenCalledTimes(1);
        expect(mockOnChange).toHaveBeenCalledWith(mockComponent, false);
    });

    it("Should reflect the correct checked state based on data prop", () => {    
        const { getByRole } = render(
          <SwitchInput
            data={mockData}
            component={mockComponent}
            onChange={jest.fn()}
          />
        );
    
        const switchElement = getByRole("switch");
    
        expect(switchElement).toHaveAttribute("aria-checked", "true");
      });

      it("Should reflect the correct unchecked state when data is false", () => {
        const mockData = { "switch-input-1": false };
        const mockComponent = { id: "switch-input-1" };
    
        const { getByRole } = render(
          <SwitchInput
            data={mockData}
            component={mockComponent}
            onChange={jest.fn()}
          />
        );
    
        const switchElement = getByRole("switch");
    
        expect(switchElement).toHaveAttribute("aria-checked", "false");
      });
});
import { fireEvent, render, screen } from "@testing-library/react";
import { TextInput } from "./index";

describe("TextInput", ()=>{
    const mockOnChange = jest.fn();
    const mockData = { "text-input-1": "Initial Value" };
    const mockComponent = { comp_id: "text-input-1", 
                            placeholder: "Enter text" };

    it("Should render the TextInput component with the correct inputs", () =>{

        const { getByPlaceholderText } = render(
            <TextInput
              data={mockData}
              component={mockComponent}
              args={{}}
              onChange={mockOnChange}
            />
        );

        const inputElement = getByPlaceholderText("Enter text") as HTMLInputElement;
        expect(inputElement).toBeInTheDocument();
        expect(inputElement.value).toBe("Initial Value");
    });

    it("Should call onChange when text is entered", () =>{
        const mockOnChange = jest.fn();

        const { getByPlaceholderText } = render(
            <TextInput
              data={mockData}
              component={mockComponent}
              args={{}}
              onChange={mockOnChange}
              onChangeText={mockOnChange}
            />
        );

        const inputElement = getByPlaceholderText("Enter text") as HTMLInputElement;
        
        fireEvent.change(inputElement, { target: { value: "New Value" } });
        expect(mockOnChange).toHaveBeenCalledWith(mockComponent, "New Value");
    });

    it("Should apply the correct className and key props", () =>{
        const additionalProps = { maxLength: 10};

        const { getByPlaceholderText } = render(
            <TextInput
              data={mockData}
              component={mockComponent}
              args={additionalProps}
              onChange={jest.fn()}
            />
          );
      
          const inputElement = getByPlaceholderText("Enter text") as HTMLInputElement;
          expect(inputElement).toHaveAttribute("maxLength", "10");
    });

});
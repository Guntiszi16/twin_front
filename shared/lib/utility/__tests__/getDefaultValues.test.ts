import { getDefaultValues } from "../getDefaultValues"; // Adjust the path accordingly
import { IMessage } from "../../index"

describe("getDefaultValues", () => {
  const mockMessage: IMessage = {
    messageId: "123",
    type: "text",
    sender: "user",
    createdAt: Date.now(),
    payload: {
      type: "wrapper:input_with_addons",
      id: "root",
      children: [
        {
          type: "input:text",
          id: "input1",
          default_value: "default1",
        },
      ],
      before: {
        type: "input:text",
        id: "beforeInput",
        default_value: "beforeValue",
      },
      after: {
        type: "input:text",
        id: "afterInput",
        default_value: "afterValue",
      },
    },
  };

  it("should return the default values for input components", () => {
    const result = getDefaultValues(mockMessage);

    expect(result).toEqual({
      input1: "default1",
      beforeInput: "beforeValue",
      afterInput: "afterValue",
    });
  });

  it("should apply the custom mapValue function", () => {
    const customMapValue = (value: any) => `Mapped: ${value}`;

    const result = getDefaultValues(mockMessage, customMapValue);

    expect(result).toEqual({
      input1: "Mapped: default1",
      beforeInput: "Mapped: beforeValue",
      afterInput: "Mapped: afterValue",
    });
  });

  it("should return an empty object when no inputs are found", () => {
    const emptyMessage: IMessage = {
      ...mockMessage,
      payload: {
        type: "wrapper:empty",
        children: [],
      },
    };

    const result = getDefaultValues(emptyMessage);

    expect(result).toEqual({});
  });

  it("should handle nested wrapper components correctly", () => {
    const nestedMessage: IMessage = {
      ...mockMessage,
      payload: {
        type: "wrapper:",
        children: [
          {
            type: "wrapper:input_with_addons",
            children: [
              {
                type: "input:text",
                id: "nestedInput",
                default_value: "nestedDefault",
              },
            ],
          },
        ],
      },
    };

    const result = getDefaultValues(nestedMessage);

    expect(result).toEqual({
      nestedInput: "nestedDefault",
    });
  });
});

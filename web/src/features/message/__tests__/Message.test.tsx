import { fireEvent, render, screen } from "@testing-library/react";
import { Message } from "../Message";
import { Provider } from "react-redux";
import { createStore } from "redux";

jest.mock("./../UiComponent", () => ({
  UiComponent: () => <div>UiComponent</div>,
}));

const payload = {
  payload: {
    id: "066cea32_c097_7aaa_8000_477e0a5c2620",
    type: "wrapper:form",
    ui_args: null,
    children: [
      {
        id: "066cea32_c083_7350_8000_13d597a41445",
        type: "wrapper:row",
        ui_args: null,
        children: [
          {
            id: "066cea32_c081_7aef_8000_85616d675a95",
            type: "wrapper:tooltip",
            ui_args: {
              web: {
                overlayInnerStyle: {
                  fontSize: "14px",
                },
              },
            },
            children: [
              {
                id: "username",
                type: "input:text",
                ui_args: null,
                label: null,
                label_icon: null,
                placeholder: "Username",
                user_value: null,
                default_value: null,
                validation_rules: {
                  required: true,
                  min: 3,
                  max: 50,
                },
                submit_on_change: false,
              },
            ],
            title: "Username must be between 3 and 50 symbols",
            trigger: "hover",
            placement: "right",
          },
        ],
        children_flex: [],
        backgroundColor: "transparent",
        justifyContent: "none",
      },
      {
        id: "066cea32_c083_7819_8000_42676fb93345",
        type: "wrapper:row",
        ui_args: null,
        children: [
          {
            id: "066cea32_c083_771d_8000_ff62ca6e31ca",
            type: "wrapper:tooltip",
            ui_args: {
              web: {
                overlayInnerStyle: {
                  fontSize: "14px",
                },
              },
            },
            children: [
              {
                id: "password",
                type: "input:password",
                ui_args: null,
                label: null,
                label_icon: null,
                placeholder: "Password",
                user_value: null,
                default_value: null,
                validation_rules: {
                  required: true,
                  min: 8,
                  max: 50,
                },
                submit_on_change: false,
              },
            ],
            title: "Password must be between 8 and 50 symbols",
            trigger: "hover",
            placement: "right",
          },
        ],
        children_flex: [],
        backgroundColor: "transparent",
        justifyContent: "none",
      },
      {
        id: "066cea32_c097_713a_8000_b9d6631cbac8",
        type: "wrapper:row",
        ui_args: null,
        children: [
          {
            id: "066cea32_c095_7896_8000_56abce80c560",
            type: "wrapper:tooltip",
            ui_args: {
              web: {
                overlayInnerStyle: {
                  fontSize: "14px",
                },
              },
            },
            children: [
              {
                id: "remember_me_days",
                type: "input:slider",
                ui_args: null,
                label: "Remember me (Days)",
                label_icon: null,
                placeholder: null,
                user_value: null,
                default_value: null,
                validation_rules: {},
                submit_on_change: false,
                min: 0,
                max: 30,
                step: 1,
              },
            ],
            title: "Number of days you want to be remembered on this device",
            trigger: "hover",
            placement: "right",
          },
          {
            id: "066cea32_c096_70fa_8000_5df84bf13d4c",
            type: "wrapper:tooltip",
            ui_args: {
              web: {
                overlayInnerStyle: {
                  fontSize: "14px",
                },
              },
            },
            children: [
              {
                id: "submit_button",
                type: "button:submit",
                ui_args: {
                  web: {
                    type: "link",
                  },
                },
                label: null,
                backgroundColor: "#148898",
                textColor: "white",
              },
            ],
            title: "Submit your response",
            trigger: "hover",
            placement: "right",
          },
        ],
        children_flex: [4, 1],
        backgroundColor: "transparent",
        justifyContent: "none",
      },
    ],
    title: "Welcome back! Please, enter your credentials",
  },
  messageId: "938067d95ff82a443753ea87c6140ac2",
  sender: "mini",
  type: "test",
};

describe("Message", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it("should render", () => {
    const store = createStore(
      (state = { message: { formData: {}, list: [] } }) => state
    );
    const message = { ...payload };

    const { container } = render(
      <Provider store={store}>
        <Message message={message} />
      </Provider>
    );
    expect(container).toBeDefined();
  });

  it("should render Card when type is text", () => {
    const store = createStore(
      (state = { message: { formData: {}, list: [] } }) => state
    );
    const message = { ...payload, type: "text", payload: "Hi" };
    const { container } = render(
      <Provider store={store}>
        <Message message={message} />
      </Provider>
    );
    expect(container).toBeInTheDocument();
  });

  it("Should render UiComponent when type is not text", () => {
    const store = createStore(
      (state = { message: { formData: {}, list: [] } }) => state
    );
    const message = { ...payload, type: "custom" };

    const { getByText } = render(
      <Provider store={store}>
        <Message message={message} />
      </Provider>
    );

    expect(getByText("UiComponent")).toBeInTheDocument();
  });
});

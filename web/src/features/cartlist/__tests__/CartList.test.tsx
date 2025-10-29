import { fireEvent, render, screen } from "@testing-library/react";
import { CartList } from "../CartList";
import { Provider } from "react-redux";
import { createStore } from "redux";

jest.mock("../../../components", () => {
  return {
    YourCart: () => <div>Cart</div>,
    YourList: () => <div>List</div>,
  };
});

describe("CartList", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it("should render", () => {
    const store = createStore(
      (state = { cartList: { cart: {}, list: {} } }) => state
    );
    const { container } = render(
      <Provider store={store}>
        <CartList />
      </Provider>
    );
    expect(container).toBeDefined();
  });

  it("should display cart when action is show", () => {
    const store = createStore(
      (
        state = {
          cartList: {
            cart: {
              id: "066cdb1e_9435_7696_8000_c3360ed8c185",
              type: "display:yourcart",
              ui_args: null,
              children: [],
              action: "show",
              position: "top-left",
            },
            list: {},
          },
        }
      ) => state
    );
    const { getByText } = render(
      <Provider store={store}>
        <CartList />
      </Provider>
    );
    expect(getByText("Cart")).toBeInTheDocument();
  });

  it("should display list when action is show", () => {
    const store = createStore(
      (
        state = {
          cartList: {
            cart: {},
            list: {
              id: "066cdb1e_9435_7696_8000_c3360ed8c185",
              type: "display:youlist",
              ui_args: null,
              children: [],
              action: "show",
              position: "top-left",
            },
          },
        }
      ) => state
    );
    const { getByText } = render(
      <Provider store={store}>
        <CartList />
      </Provider>
    );
    expect(getByText("List")).toBeInTheDocument();
  });

  it("should display cart and list when action is show", () => {
    const store = createStore(
      (
        state = {
          cartList: {
            cart: {
              id: "066cdb1e_9435_7696_8000_c3360ed8c185",
              type: "display:yourcart",
              ui_args: null,
              children: [],
              action: "show",
              position: "top-left",
            },
            list: {
              id: "066cdb1e_9435_7696_8000_c3360ed8c185",
              type: "display:youlist",
              ui_args: null,
              children: [],
              action: "show",
              position: "top-left",
            },
          },
        }
      ) => state
    );
    const { getByText } = render(
      <Provider store={store}>
        <CartList />
      </Provider>
    );
    expect(getByText("Cart")).toBeInTheDocument();
    expect(getByText("List")).toBeInTheDocument();
  });
});

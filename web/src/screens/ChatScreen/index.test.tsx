import { render, screen } from "@testing-library/react";
import { ChatScreen } from "./index";

const mockDispatch = jest.fn();

jest.mock("react-redux", () => ({
  useDispatch: () => mockDispatch,
  useSelector: jest.fn(),
}));

jest.mock("../../features", () => {
  return {
    ChatBox: () => <div data-testid="ChatBox" />,
    MessageList: () => <div data-testid="MessageList" />,
    CartList: () => <div data-testid="CartList" />,
  };
});

jest.mock("lottie-react", () => {
  return {
    __esModule: true,
    default: () => <div data-testid="LottieAnimation" />,
  };
});

jest.mock("../../components", () => {
  return {
    ImageBackground: () => <div data-testid="ImageBackground" />,
    ServerState: () => <div data-testid="ServerState" />,
  };
});
describe("ChatScreen", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it("should render", () => {
    render(<ChatScreen />);
    expect(screen.getByTestId("ImageBackground")).toBeInTheDocument();
  });
});

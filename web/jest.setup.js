// jest.setup.js
// Mocking Firebase messaging
jest.mock("firebase/messaging", () => {
  return {
    getMessaging: jest.fn().mockReturnValue({
      requestPermission: jest.fn().mockResolvedValue("authorized"),
    }),
    getToken: jest.fn().mockResolvedValue("mocked-token"),
    onMessage: jest.fn().mockImplementation((callback) => {
      callback({ notification: { title: "Test", body: "Message" } });
    }),
  };
});


global.Notification = {
  permission: "default",
  requestPermission: jest.fn(() => Promise.resolve("granted")),
}
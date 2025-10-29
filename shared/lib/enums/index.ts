export * from "./AppMode";
export * from "./ComponentTypes";
export * from "./Locale";
export * from "./TwinPlatform";

export enum StationaryActionType {
  SHOW = "show",
  HIDE = "hide",
}

export enum StationaryType {
  CART = "cart",
  LIST = "list",
  NOTIFICATION = "notification",
}

export enum StationaryPositionType {
  TOP_LEFT = "top-left",
  TOP_RIGHT = "top-right",
}

export enum TwinAppEvent {
  onAppOnline = "app.online.event",
  onScrollToEnd = "app.scrollTo.end",
  onScrollToElement = "app.scrollTo.element",
  onReconnecting = "app.reconnecting",
  onConnecting = "app.connecting",
  onConnectionError = "app.connection.error",
}

export enum OS {
  Windows = "Windows",
  MacOS = "MacOS",
  Linux = "Linux",
  IOS = "ios",
  Android = "Android",
}

export enum Browser {
  Firefox = "Firefox",
  Chrome = "Chrome",
  Safari = "Safari",
  Opera = "Opera",
  IE = "IE",
  Edge = "Edge",
  EdgeChromium = "EdgeChromium",
  Blink = "Blink",
}

enum NotifiactionButtonTypes {
  OPEN_IN_CHAT ="open_in_chat",
  SNOOZE = "snooze",
  DISMISS = "dismiss"
}
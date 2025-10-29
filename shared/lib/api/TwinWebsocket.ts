import { useEffect } from "react";
import type { Socket } from "socket.io-client";
import io from "socket.io-client";
import { AppMode, Locale, TwinPlatform } from "../enums";
import { TwinApiEvent } from "./TwinApiEvent.ts";

export class TwinWebsocket {
  private socket: Socket | null = null;
  private _initializing = false;
  private _doCheckInitialized = false;
  private _eventHub: { [key: string]: (arg?: any) => void } = {};
  private _token = null;
  private _deviceId = null;

  constructor(
    private readonly url: string | undefined,
    private readonly platform: TwinPlatform,
    private query: {} = {}
  ) {
    this.socket = null;
  }

  public async connect() {
    if (!this.url) throw new Error("Socker URL is null.");

    if (this.socket?.connected || this._initializing) {
      console.log("[TwinWebsocket] Already connected or initializing. Skipping connect.");
      return;
    }

    this._initializing = true;
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; //output will be "Asia/Calcutta""

    try {
      this.socket = await io(this.url, {
        transports: ["websocket"],
        query: {
          platform: this.platform,
          AUTH_TOKEN: this._token ?? this.query["AUTH_TOKEN"],
          user_timezone: timeZone,
          DEVICE_ID: this._deviceId ?? this.query["DEVICE_ID"],
        },
      });
    } catch (err) {
      console.log(err);
    }

    await this.doCheck();

    this.socket.onAny((event, args) => this.triggerEvent(event, args));

    this.socket.on("connect", () => {
      console.log("[TwinWebsocket] connected");
      this._initializing = false;
      this.triggerEvent(TwinApiEvent.Connect);
    });

    this.socket.on("error", (error) => {
      console.log("[TwinWebsocket] error");
      this._initializing = false;
      this.triggerEvent(TwinApiEvent.Error, error);
    });

    this.socket.on("reconnect_error", (error) => {
      console.log("[TwinWebsocket] reconnect error");
       this._initializing = false;
      this.triggerEvent(TwinApiEvent.Error);
    });

    this.socket.on("reconnect_failed", () => {
      console.log("[TwinWebsocket] reconnect failed");
      this._initializing = false;
      this.triggerEvent(TwinApiEvent.Error);
    });

    this.socket.on("disconnect", () => {
      console.log("[TwinWebsocket] disconnected");
      this._initializing = false;
      this.triggerEvent(TwinApiEvent.Disconnect);
    });

    this.socket.onAnyOutgoing((event, ...args) => {
      this.triggerEvent(TwinApiEvent.AnyOutgoingMessage, args);
    });
  }

  public async reconnect() {
    if (this.socket?.connected || this._initializing) {
      console.log("[TwinWebsocket] Reconnect skipped — already connected or initializing.");
      return;
    }
    try {
      await this.disconnect();
      await this.connect();
    } catch (err) {
      console.log(err);
    }
  }

  public get status(): "connected" | "connecting" | "disconnected" {  
    if (this.socket?.connected) { 
      return "connected";
    } 
    if (this._initializing){
       return "connecting";
    }
    return "disconnected";
  }

  public async disconnect() {
    console.log("[TwinWebsocket] calling disconnect");
    if (this.socket) {
      await this.socket?.disconnect();
      this.socket = null;
      this._initializing = false;
    }
  }

  public async overrideQueuryParam({
    authToken,
    deviceId,
  }: {
    authToken: string;
    deviceId: string;
  }) {
    this._token = authToken;
    this._deviceId = deviceId;
    if ((this.socket && this._token) || (this.socket && this._deviceId)) {
      await this.disconnect();
      await this.connect();
    }
    return this;
  }

  private async doCheck() {
    if (this._doCheckInitialized) {
      return;
    }

    this._doCheckInitialized = true;
    let interval = -1;
    let checkCount = 0;
    interval = setInterval(() => {
      if (checkCount > 15) {
        this.disconnect();
        this._doCheckInitialized = false;
        clearInterval(interval);
        this.triggerEvent(TwinApiEvent.Error);
        return;
      }

      if (this.socket?.connected) {
        this._doCheckInitialized = false;
        clearInterval(interval);
      }
      console.log("[TwinWebsocket] checking connection status");
      checkCount++;
    }, 2000);
  }

  public async setMode(mode: AppMode): Promise<void> {
    await this._emit("change_mode", { mode });
  }

  public async setLocale(locale: Locale): Promise<void> {
    return await this._emit("change_locale", { locale });
  }

  public async voiceChunk(bytes: any, seqNo: number) {
    await this._emit("voice", { data: bytes, seqNo });
  }

  public async voiceEnd(label: string) {
    console.log(`[TwinWebsocket] voiceEnd: ${label}`);
    await this._emit("voice_end", { msgLabel: label });
  }

  public async message(message: any) {
    return await this._emit("message", message);
  }

  public async setUserSettings(message: any) {
    return await this._emit("user_settings", message);
  }

  public async uiResponse(messageId: string, data: any) {
    return await this._emit("ui_response", { messageId, data });
  }

  public async setNotification(message: any) {
    return await this._emit("notification", message);
  }

  public async sendNotificationCallback(data: any) {
    const actionPayload = { action_payload: data };
    return this._emit("action_callback", actionPayload);
  }
  public async uiComponentChange(
    messageId: string,
    componentId: string,
    value: any
  ) {
    return await this._emit("ui_component_change", {
      messageId,
      componentId,
      value,
    });
  }

  public async uiComponentQuery(
    messageId: string,
    componentId: string,
    action: string,
    query: any,
    category: string
  ) {
    return new Promise((resolve, reject) => {
      const callback = (response) => {
        console.log(
          `[TwinWebsocket] Received ${action}_ack - ${response.messageId}, ${response.componentId}, ${response.query}`
        );
        if (
          response.messageId !== messageId ||
          response.componentId !== componentId ||
          response.query !== query
        ) {
          return;
        }

        resolve(response.data);
      };

      this.socket?.on(`${action}_ack`, callback);

      setTimeout(() => {
        this.socket?.off(`${action}_ack`, callback);
      }, 3000);

      console.log(
        `[TwinWebsocket] Emitting ${action} - ${messageId}, ${componentId}, ${query}, category: ${category}`
      );
      this.socket?.emit(action, { messageId, componentId, query, category });
    });
  }

  public async uiComponentAction(
    messageId: string,
    componentId: string,
    action: string,
    data: any,
    action_payload: any = null
  ) {
    const actionData = {
      messageId,
      componentId,
      data,
      action_payload,
    };
    return await this._emit(action, actionData);
  }

  public async addEventListener(
    event: TwinApiEvent,
    callback: (...args: any[]) => any
  ): Promise<void> {
    this._eventHub[event] = callback;
  }

  public get connected(): boolean {
    return this.socket?.connected;
  }

  // Unsubscribe
  public async removeEventListener(event: TwinApiEvent): Promise<void> {
    delete this._eventHub[event];
  }

  public async removeEventListenerAll(): Promise<void> {
    this._eventHub = {};
  }

  private async _emit(event: string, data: any) {
    if (!this.socket?.connected) {
      await this.reconnect();
    }

    console.log(`[TwinWebsocket] Emitting ${event}`);
    this.socket?.emit(event, data);
  }

  private async triggerEvent(event: TwinApiEvent, args?: any) {
    let cb = this._eventHub[event];
    if (cb) cb(args);
  }
}

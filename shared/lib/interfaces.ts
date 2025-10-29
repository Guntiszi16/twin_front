export type MessageType = "text" | "voice" | "ui_component";

export type MessageSender = "user" | "ai_agent";

export interface IMessage {
  messageId: string;
  payload: any;
  createdAt: Date;
  type: MessageType;
  sender: MessageSender;
}

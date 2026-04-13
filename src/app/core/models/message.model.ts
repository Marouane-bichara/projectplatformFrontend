export type AttachmentType = 'image' | 'video' | null;

export interface MessageRequestDTO {
  conversationId: number;
  senderId?: number;
  encryptedContent?: string | null;
  attachmentUrl?: string | null;
  attachmentType?: AttachmentType;
}

export interface MessageResponseDTO {
  id: number;
  conversationId: number;
  senderId: number;
  senderUsername: string;
  senderDisplayName: string;
  encryptedContent: string | null;
  attachmentUrl: string | null;
  attachmentType: AttachmentType;
  isRead: boolean;
  readAt: string | null;
  deletedAt: string | null;
  timestamp: string;
}

export interface UploadResponseDTO {
  url: string;
  type: Exclude<AttachmentType, null>;
}

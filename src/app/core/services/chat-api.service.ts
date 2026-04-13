import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from '../api/api-config';
import { ConversationDTO } from '../models/conversation.model';
import { MessageResponseDTO } from '../models/message.model';

export interface MarkConversationReadResponse {
  updatedCount: number;
}

@Injectable({ providedIn: 'root' })
export class ChatApiService {
  constructor(private http: HttpClient) {}

  getOrCreateConversation(recipientId: number): Observable<number> {
    return this.http.post<number>(API.chat.conversation(recipientId), null);
  }

  createConversation(recipientId: number): Observable<number> {
    return this.getOrCreateConversation(recipientId);
  }

  getConversations(): Observable<ConversationDTO[]> {
    return this.http.get<ConversationDTO[]>(API.chat.conversations);
  }

  getHistory(conversationId: number): Observable<MessageResponseDTO[]> {
    return this.http.get<MessageResponseDTO[]>(API.chat.history(conversationId));
  }

  markMessageRead(messageId: number): Observable<MessageResponseDTO> {
    return this.http.post<MessageResponseDTO>(API.chat.markMessageRead(messageId), null);
  }

  markConversationRead(conversationId: number): Observable<MarkConversationReadResponse> {
    return this.http.post<MarkConversationReadResponse>(API.chat.markConversationRead(conversationId), null);
  }

  deleteMessage(messageId: number): Observable<void> {
    return this.http.delete<void>(API.chat.deleteMessage(messageId));
  }
}

import { environment } from '../../../environments/environment';

export const API = {
  baseUrl: environment.apiBaseUrl,
  wsUrl: environment.wsUrl,

  auth: {
    login: `${environment.apiBaseUrl}/api/auth/login`,
    register: `${environment.apiBaseUrl}/api/auth/register`,
  },

  users: {
    base: `${environment.apiBaseUrl}/api/users`,
    me: `${environment.apiBaseUrl}/api/users/me`,
    byId: (id: number) => `${environment.apiBaseUrl}/api/users/${id}`,
    all: `${environment.apiBaseUrl}/api/users/all`,
    search: `${environment.apiBaseUrl}/api/users`,
  },

  chat: {
    conversations: `${environment.apiBaseUrl}/api/chat/conversations`,
    conversation: (recipientId: number) =>
      `${environment.apiBaseUrl}/api/chat/conversation/${recipientId}`,
    history: (conversationId: number) =>
      `${environment.apiBaseUrl}/api/chat/history/${conversationId}`,
    markMessageRead: (messageId: number) =>
      `${environment.apiBaseUrl}/api/chat/messages/${messageId}/read`,
    markConversationRead: (conversationId: number) =>
      `${environment.apiBaseUrl}/api/chat/conversations/${conversationId}/read`,
    deleteMessage: (messageId: number) => `${environment.apiBaseUrl}/api/chat/messages/${messageId}`,
    uploadMedia: `${environment.apiBaseUrl}/api/chat/media/upload`,
  },

  follows: {
    search: `${environment.apiBaseUrl}/api/follows/search`,
    sendRequest: (targetUserId: number) =>
      `${environment.apiBaseUrl}/api/follows/requests/${targetUserId}`,
    pending: `${environment.apiBaseUrl}/api/follows/requests/pending`,
    accept: (requestId: number) =>
      `${environment.apiBaseUrl}/api/follows/requests/${requestId}/accept`,
    reject: (requestId: number) =>
      `${environment.apiBaseUrl}/api/follows/requests/${requestId}/reject`,
    following: `${environment.apiBaseUrl}/api/follows/following`,
  },
};

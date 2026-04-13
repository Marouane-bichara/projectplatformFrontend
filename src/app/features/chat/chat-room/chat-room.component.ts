import { AfterViewChecked, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, finalize } from 'rxjs';
import { AuthService } from '../../../core/auth/auth.service';
import { MessageRequestDTO, MessageResponseDTO } from '../../../core/models/message.model';
import { ChatApiService } from '../../../core/services/chat-api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { UploadApiService } from '../../../core/services/upload-api.service';
import { ChatSocketService } from '../../../core/websocket/chat-socket.service';
import { ChatComposerComponent, ComposePayload } from '../chat-composer/chat-composer.component';
import { ChatMessageItemComponent } from '../chat-message-item/chat-message-item.component';

@Component({
  selector: 'app-chat-room',
  standalone: true,
  imports: [ChatMessageItemComponent, ChatComposerComponent],
  host: { class: 'flex h-full min-h-0 flex-1 flex-col' },
  template: `
    <div class="flex h-full min-h-0 flex-col bg-white dark:bg-black">
      <header class="h-14 shrink-0 border-b border-gray-200 dark:border-zinc-800 px-4 flex items-center justify-between">
        <div>
          <h2 class="text-sm font-black text-gray-900 dark:text-white">Conversation #{{ conversationId }}</h2>
          <p class="text-[11px] text-gray-500 dark:text-zinc-500">{{ connectionLabel }}</p>
        </div>
        <button
          type="button"
          class="text-xs font-semibold text-gray-500 dark:text-zinc-500 hover:text-sky-500"
          (click)="router.navigate(['/chat'])"
        >
          Back
        </button>
      </header>

      <div #msgContainer class="flex-1 min-h-0 overflow-y-auto px-3 py-4 sm:px-4 space-y-3">
        @if (loadingHistory) {
          <p class="text-sm text-center text-gray-500 dark:text-zinc-500 py-8">Loading conversation...</p>
        }

        @if (!loadingHistory && messages.length === 0) {
          <p class="text-sm text-center text-gray-500 dark:text-zinc-500 py-8">No messages yet</p>
        }

        @for (msg of messages; track msg.id) {
          <app-chat-message-item
            [message]="msg"
            [currentUserId]="currentUserId"
            [canDelete]="canDelete(msg)"
            (deleteClick)="deleteMessage($event)"
          />
        }
      </div>

      <app-chat-composer #composer (messageSubmit)="sendMessage($event)" />
    </div>
  `,
})
export class ChatRoomComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('msgContainer') private msgContainer?: ElementRef<HTMLDivElement>;
  @ViewChild('composer') private composer?: ChatComposerComponent;

  conversationId = 0;
  currentUserId = 0;
  loadingHistory = true;
  messages: MessageResponseDTO[] = [];

  private tempId = -1;
  private shouldScrollBottom = false;
  private routeSub?: Subscription;
  private messageSub?: Subscription;
  private visibilityHandler = () => this.markConversationRead();

  constructor(
    private route: ActivatedRoute,
    public router: Router,
    private authService: AuthService,
    private chatApi: ChatApiService,
    private chatSocket: ChatSocketService,
    private uploadApi: UploadApiService,
    private notification: NotificationService
  ) {}

  ngOnInit(): void {
    this.currentUserId = this.authService.currentUserId() ?? 0;

    this.chatSocket.connect();
    this.messageSub = this.chatSocket.messages$.subscribe((incoming) => {
      if (incoming.conversationId !== this.conversationId) return;
      this.upsertMessage(incoming);

      if (!this.isMine(incoming) && !incoming.isRead && this.isConversationVisible()) {
        this.chatApi.markMessageRead(incoming.id).subscribe({
          next: (updated) => this.upsertMessage(updated),
        });
      }
    });

    this.routeSub = this.route.params.subscribe((params) => {
      this.conversationId = Number(params['conversationId']);
      this.loadConversation();
    });

    document.addEventListener('visibilitychange', this.visibilityHandler);
  }

  ngAfterViewChecked(): void {
    if (!this.shouldScrollBottom) return;
    const container = this.msgContainer?.nativeElement;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
    this.shouldScrollBottom = false;
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
    this.messageSub?.unsubscribe();
    document.removeEventListener('visibilitychange', this.visibilityHandler);
  }

  get connectionLabel(): string {
    return this.chatSocket.isConnected() ? 'Live' : 'Reconnecting...';
  }

  sendMessage(payload: ComposePayload): void {
    const composer = this.composer;
    if (!composer) return;
    if (!payload.text && !payload.file) return;

    composer.setSending(true);

    const sendWithAttachment = (attachmentUrl: string | null, attachmentType: 'image' | 'video' | null): void => {
      const outgoing: MessageRequestDTO = {
        conversationId: this.conversationId,
        senderId: this.currentUserId,
        encryptedContent: payload.text || null,
        attachmentUrl,
        attachmentType,
      };

      const optimistic: MessageResponseDTO = {
        id: this.tempId--,
        conversationId: this.conversationId,
        senderId: this.currentUserId,
        senderUsername: this.authService.currentUsername() ?? 'me',
        senderDisplayName: this.authService.currentFullName() ?? (this.authService.currentUsername() ?? 'Me'),
        encryptedContent: outgoing.encryptedContent ?? null,
        attachmentUrl,
        attachmentType,
        isRead: false,
        readAt: null,
        deletedAt: null,
        timestamp: new Date().toISOString(),
      };

      this.messages = [...this.messages, optimistic];
      this.messages = this.sortMessages(this.messages);
      this.shouldScrollBottom = true;
      this.chatSocket.sendMessage(outgoing);
      composer.clearDraft();
      composer.setSending(false);
    };

    if (payload.file) {
      this.uploadApi
        .uploadChatMedia(payload.file)
        .pipe(finalize(() => composer.setSending(false)))
        .subscribe({
          next: (upload) => {
            sendWithAttachment(upload.url, upload.type);
          },
          error: () => {
            this.notification.error('Upload failed. Please try another file.');
          },
        });
      return;
    }

    sendWithAttachment(null, null);
  }

  deleteMessage(messageId: number): void {
    this.chatApi.deleteMessage(messageId).subscribe({
      next: () => {
        this.messages = this.messages.map((message) => {
          if (message.id !== messageId) return message;
          return {
            ...message,
            encryptedContent: null,
            attachmentUrl: null,
            attachmentType: null,
            deletedAt: new Date().toISOString(),
          };
        });
        this.notification.success('Message deleted');
      },
      error: (error) => {
        if (error?.status === 409) {
          this.notification.warning('Delete window expired');
          return;
        }
        this.notification.error('Failed to delete message');
      },
    });
  }

  canDelete(message: MessageResponseDTO): boolean {
    if (!this.isMine(message) || !!message.deletedAt || message.id < 1) return false;
    const ageMs = Date.now() - new Date(message.timestamp).getTime();
    return ageMs < 2 * 60 * 60 * 1000;
  }

  private loadConversation(): void {
    this.loadingHistory = true;
    this.messages = [];

    this.chatApi.getHistory(this.conversationId).subscribe({
      next: (history) => {
        this.messages = this.sortMessages(history);
        this.loadingHistory = false;
        this.shouldScrollBottom = true;
        this.markConversationRead();
      },
      error: () => {
        this.loadingHistory = false;
      },
    });
  }

  private markConversationRead(): void {
    if (!this.conversationId || !this.isConversationVisible()) return;

    this.chatApi.markConversationRead(this.conversationId).subscribe({
      next: () => {
        const now = new Date().toISOString();
        this.messages = this.messages.map((message) =>
          this.isMine(message)
            ? message
            : {
                ...message,
                isRead: true,
                readAt: message.readAt ?? now,
              }
        );
      },
    });
  }

  private upsertMessage(incoming: MessageResponseDTO): void {
    const existingIndex = this.messages.findIndex((msg) => msg.id === incoming.id);
    if (existingIndex >= 0) {
      const updated = [...this.messages];
      updated[existingIndex] = incoming;
      this.messages = this.sortMessages(updated);
      return;
    }

    const optimisticIndex = this.messages.findIndex(
      (msg) =>
        msg.id < 0
        && this.isMine(incoming)
        && msg.encryptedContent === incoming.encryptedContent
        && msg.attachmentUrl === incoming.attachmentUrl
    );

    if (optimisticIndex >= 0) {
      const updated = [...this.messages];
      updated[optimisticIndex] = incoming;
      this.messages = this.sortMessages(updated);
      this.shouldScrollBottom = true;
      return;
    }

    this.messages = this.sortMessages([...this.messages, incoming]);
    this.shouldScrollBottom = true;
  }

  private sortMessages(messages: MessageResponseDTO[]): MessageResponseDTO[] {
    return [...messages].sort((a, b) => {
      const timeDiff = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      if (timeDiff !== 0) return timeDiff;
      return a.id - b.id;
    });
  }

  private isMine(message: MessageResponseDTO): boolean {
    return Number(message.senderId) === Number(this.currentUserId);
  }

  private isConversationVisible(): boolean {
    return !document.hidden;
  }
}

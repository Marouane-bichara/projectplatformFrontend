import { Component, EventEmitter, Input, Output } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { MessageResponseDTO } from '../../../core/models/message.model';

@Component({
  selector: 'app-chat-message-item',
  standalone: true,
  template: `
    <div class="flex w-full" [class.justify-end]="isMine" [class.justify-start]="!isMine">
      <div class="max-w-[82%] sm:max-w-[70%]">
        @if (!isMine) {
          <p class="mb-1 ml-1 text-[11px] text-gray-500 dark:text-zinc-500">{{ displaySender }}</p>
        }

        <div
          class="rounded-2xl px-3.5 py-2.5 shadow-sm"
          [class]="isMine
            ? 'bg-sky-500 text-white rounded-br-sm'
            : 'bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-white rounded-bl-sm'"
        >
          @if (message.deletedAt) {
            <p class="italic opacity-70">This message was deleted</p>
          } @else {
            @if (message.attachmentType === 'image' && message.attachmentUrl) {
              <img
                [src]="resolvedAttachmentUrl"
                alt="Image attachment"
                class="rounded-xl max-h-72 w-auto mb-2"
              />
            }

            @if (message.attachmentType === 'video' && message.attachmentUrl) {
              <video
                [src]="resolvedAttachmentUrl"
                controls
                class="rounded-xl max-h-80 w-full mb-2"
              ></video>
            }

            @if (message.encryptedContent) {
              <p class="whitespace-pre-wrap break-words">{{ message.encryptedContent }}</p>
            }
          }
        </div>

        <div class="mt-1 flex items-center gap-2" [class.justify-end]="isMine">
          <span class="text-[10px] text-gray-400 dark:text-zinc-600">{{ formattedTime }}</span>
          @if (isMine) {
            <span class="text-[10px] font-medium" [class]="message.isRead ? 'text-emerald-500' : 'text-gray-400 dark:text-zinc-600'">
              {{ message.isRead ? 'Seen' : 'Sent' }}
            </span>
          }
          @if (canDelete) {
            <button
              type="button"
              class="text-[10px] font-semibold text-red-500 hover:text-red-600 transition-colors"
              (click)="deleteClick.emit(message.id)"
            >
              Delete
            </button>
          }
        </div>
      </div>
    </div>
  `,
})
export class ChatMessageItemComponent {
  @Input({ required: true }) message!: MessageResponseDTO;
  @Input({ required: true }) currentUserId!: number;
  @Input() canDelete = false;
  @Output() deleteClick = new EventEmitter<number>();

  get isMine(): boolean {
    return this.message.senderId === this.currentUserId;
  }

  get displaySender(): string {
    return this.message.senderDisplayName || this.message.senderUsername;
  }

  get formattedTime(): string {
    return new Date(this.message.timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  get resolvedAttachmentUrl(): string {
    const url = this.message.attachmentUrl ?? '';
    if (!url) return '';
    if (/^https?:\/\//.test(url)) return url;
    return `${environment.apiBaseUrl}${url}`;
  }
}

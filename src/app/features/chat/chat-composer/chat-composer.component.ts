import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ComposePayload {
  text: string;
  file: File | null;
}

@Component({
  selector: 'app-chat-composer',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-black p-3 sm:p-4">
      @if (previewUrl) {
        <div class="mb-3 rounded-2xl border border-gray-200 dark:border-zinc-800 p-2 bg-gray-50 dark:bg-zinc-900">
          <div class="flex items-center justify-between mb-2">
            <p class="text-xs text-gray-500 dark:text-zinc-500">Attachment preview</p>
            <button
              type="button"
              class="text-xs font-semibold text-red-500"
              (click)="clearAttachment()"
            >
              Remove
            </button>
          </div>
          @if (attachmentType === 'image') {
            <img [src]="previewUrl" class="max-h-48 rounded-xl" alt="Preview" />
          }
          @if (attachmentType === 'video') {
            <video [src]="previewUrl" controls class="max-h-56 rounded-xl w-full"></video>
          }
        </div>
      }

      <form class="flex items-end gap-2" (ngSubmit)="submit()">
        <label
          class="w-10 h-10 rounded-full border border-gray-300 dark:border-zinc-700 flex items-center justify-center cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors"
        >
          <input
            type="file"
            class="hidden"
            accept="image/*,video/*"
            (change)="onFileSelected($event)"
          />
          <span class="text-sm font-bold">+</span>
        </label>

        <textarea
          [(ngModel)]="text"
          name="text"
          rows="1"
          placeholder="Write a message"
          class="flex-1 resize-none rounded-2xl border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2.5 text-sm text-gray-900 dark:text-white outline-none focus:border-sky-500"
        ></textarea>

        <button
          type="submit"
          [disabled]="!isValid || sending"
          class="rounded-full bg-sky-500 text-white px-4 py-2.5 text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {{ sending ? 'Sending...' : 'Send' }}
        </button>
      </form>
    </div>
  `,
})
export class ChatComposerComponent implements OnDestroy {
  @Output() messageSubmit = new EventEmitter<ComposePayload>();

  text = '';
  attachment: File | null = null;
  attachmentType: 'image' | 'video' | null = null;
  previewUrl: string | null = null;
  sending = false;

  get isValid(): boolean {
    return this.text.trim().length > 0 || !!this.attachment;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
    }

    this.attachment = file;
    this.attachmentType = file.type.startsWith('video/') ? 'video' : 'image';
    this.previewUrl = URL.createObjectURL(file);
  }

  submit(): void {
    if (!this.isValid || this.sending) return;
    this.messageSubmit.emit({ text: this.text.trim(), file: this.attachment });
  }

  setSending(value: boolean): void {
    this.sending = value;
  }

  clearDraft(): void {
    this.text = '';
    this.clearAttachment();
  }

  clearAttachment(): void {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
    }
    this.previewUrl = null;
    this.attachment = null;
    this.attachmentType = null;
  }

  ngOnDestroy(): void {
    this.clearAttachment();
  }
}

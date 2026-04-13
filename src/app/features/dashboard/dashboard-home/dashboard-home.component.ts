import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { ChatApiService } from '../../../core/services/chat-api.service';
import { ConversationDTO } from '../../../core/models/conversation.model';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="max-w-2xl mx-auto">
      <!-- Sticky header -->
      <div class="sticky top-0 z-10 h-14 flex items-center px-4 border-b border-gray-200 dark:border-zinc-800 bg-white/90 dark:bg-black/90 backdrop-blur-md">
        <h1 class="text-xl font-black text-gray-900 dark:text-white">Home</h1>
      </div>

      <!-- Welcome banner -->
      <div class="p-4 border-b border-gray-200 dark:border-zinc-800">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-full bg-sky-500 flex items-center justify-center text-white font-black text-base shrink-0">
            {{ initial }}
          </div>
          <div>
            <p class="font-bold text-gray-900 dark:text-white">Welcome back, <span class="text-sky-500">{{ authService.currentUsername() }}</span>!</p>
            <p class="text-sm text-gray-500 dark:text-zinc-500 mt-0.5">Here's what's happening with your account.</p>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-3 divide-x divide-gray-200 dark:divide-zinc-800 border-b border-gray-200 dark:border-zinc-800">
        <div class="p-5 text-center">
          <p class="text-2xl font-black text-gray-900 dark:text-white">{{ conversations.length }}</p>
          <p class="text-xs text-gray-500 dark:text-zinc-500 mt-0.5 font-medium">Conversations</p>
        </div>
        <div class="p-5 text-center">
          <p class="text-2xl font-black text-gray-900 dark:text-white">{{ uniqueContacts }}</p>
          <p class="text-xs text-gray-500 dark:text-zinc-500 mt-0.5 font-medium">Contacts</p>
        </div>
        <div class="p-5 text-center">
          <p class="text-2xl font-black text-emerald-500">●</p>
          <p class="text-xs text-gray-500 dark:text-zinc-500 mt-0.5 font-medium">Active</p>
        </div>
      </div>

      <!-- Quick actions -->
      <div class="border-b border-gray-200 dark:border-zinc-800 px-4 py-3">
        <p class="text-sm font-bold text-gray-500 dark:text-zinc-500">Quick links</p>
      </div>

      <a routerLink="/chat"
        class="flex items-center gap-3 px-4 py-4 border-b border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors group">
        <div class="w-10 h-10 rounded-full bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
        </div>
        <div class="flex-1">
          <p class="font-bold text-sm text-gray-900 dark:text-white">Messages</p>
          <p class="text-xs text-gray-500 dark:text-zinc-500">Open your conversations</p>
        </div>
        <svg class="w-4 h-4 text-gray-400 dark:text-zinc-600 group-hover:text-gray-600 dark:group-hover:text-zinc-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </a>

      <a routerLink="/discover"
        class="flex items-center gap-3 px-4 py-4 border-b border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors group">
        <div class="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-500/15 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
        </div>
        <div class="flex-1">
          <p class="font-bold text-sm text-gray-900 dark:text-white">Explore</p>
          <p class="text-xs text-gray-500 dark:text-zinc-500">Discover new people to follow</p>
        </div>
        <svg class="w-4 h-4 text-gray-400 dark:text-zinc-600 group-hover:text-gray-600 dark:group-hover:text-zinc-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </a>

      <a routerLink="/profile"
        class="flex items-center gap-3 px-4 py-4 border-b border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors group">
        <div class="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
        </div>
        <div class="flex-1">
          <p class="font-bold text-sm text-gray-900 dark:text-white">Profile</p>
          <p class="text-xs text-gray-500 dark:text-zinc-500">Edit your info and social links</p>
        </div>
        <svg class="w-4 h-4 text-gray-400 dark:text-zinc-600 group-hover:text-gray-600 dark:group-hover:text-zinc-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
      </a>

      <!-- Recent conversations -->
      @if (conversations.length > 0) {
        <div class="px-4 py-3 border-b border-gray-200 dark:border-zinc-800">
          <p class="text-sm font-bold text-gray-500 dark:text-zinc-500">Recent conversations</p>
        </div>
        @for (conv of conversations.slice(0, 5); track conv.id) {
          <a [routerLink]="['/chat', conv.id]"
            class="flex items-center gap-3 px-4 py-3.5 border-b border-gray-200 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors">
            <div class="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
              {{ getInitial(conv) }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-bold text-sm text-gray-900 dark:text-white truncate">{{ getDisplayName(conv) }}</p>
              <p class="text-xs text-gray-500 dark:text-zinc-500">Conversation #{{ conv.id }}</p>
            </div>
            <svg class="w-4 h-4 text-gray-400 dark:text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </a>
        }
      }
    </div>
  `,
})
export class DashboardHomeComponent implements OnInit {
  conversations: ConversationDTO[] = [];
  uniqueContacts = 0;
  initial = '';

  constructor(
    public authService: AuthService,
    private chatApi: ChatApiService
  ) {}

  ngOnInit(): void {
    const u = this.authService.currentUsername();
    this.initial = u ? u.charAt(0).toUpperCase() : '?';

    this.chatApi.getConversations().subscribe({
      next: (convs) => {
        this.conversations = convs;
        const names = new Set<string>();
        convs.forEach((c) => c.participantUsernames.forEach((n) => names.add(n)));
        names.delete(u ?? '');
        this.uniqueContacts = names.size;
      },
    });
  }

  getDisplayName(conv: ConversationDTO): string {
    const me = this.authService.currentUsername();
    const other = conv.participantUsernames.find((n) => n !== me);
    return other ?? `Conversation #${conv.id}`;
  }

  getInitial(conv: ConversationDTO): string {
    return this.getDisplayName(conv).charAt(0).toUpperCase();
  }
}

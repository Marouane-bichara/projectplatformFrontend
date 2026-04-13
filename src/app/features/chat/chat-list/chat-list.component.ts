import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { ChatApiService } from '../../../core/services/chat-api.service';
import { FollowApiService } from '../../../core/services/follow-api.service';
import { AuthService } from '../../../core/auth/auth.service';
import { ConversationDTO } from '../../../core/models/conversation.model';
import { FollowUserSummaryDTO } from '../../../core/models/follow-user-summary.model';

@Component({
  selector: 'app-chat-list',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="flex h-[calc(100vh-0px)] md:h-screen">

      <!-- Sidebar: conversation list -->
      <div class="w-full md:w-80 lg:w-96 border-r border-gray-200 dark:border-zinc-800 flex flex-col bg-white dark:bg-black"
           [class.hidden]="selectedConversation && isMobile"
           [class.flex]="!selectedConversation || !isMobile">

        <!-- Header -->
        <div class="sticky top-0 z-10 h-14 flex items-center px-4 border-b border-gray-200 dark:border-zinc-800 bg-white/90 dark:bg-black/90 backdrop-blur-md">
          <h2 class="text-xl font-black text-gray-900 dark:text-white">Messages</h2>
        </div>

        <!-- List -->
        <div class="flex-1 overflow-y-auto">
          @if (loading) {
            <div class="flex items-center justify-center py-16">
              <span class="w-5 h-5 rounded-full border-2 border-gray-200 dark:border-zinc-700 border-t-sky-500 animate-spin"
                    style="animation: spin 0.7s linear infinite;"></span>
            </div>
          }

          @if (!loading && conversations.length === 0) {
            <div class="flex flex-col items-center justify-center h-48 px-6 text-center">
              <p class="font-bold text-gray-900 dark:text-white">No conversations yet</p>
              <p class="text-sm text-gray-500 dark:text-zinc-500 mt-1">Follow someone and start chatting</p>
            </div>
          }

          @for (conv of conversations; track conv.id) {
            <div class="flex items-center gap-3 px-4 py-3.5 border-b border-gray-100 dark:border-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors"
                 [class.bg-gray-50]="selectedConversation === conv.id"
                 [class.dark:bg-zinc-900]="selectedConversation === conv.id">
              <button type="button"
                (click)="goToProfile(conv)"
                class="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white text-sm font-bold shrink-0 hover:ring-2 hover:ring-sky-400 transition-all">
                {{ getInitial(conv) }}
              </button>
              <a [routerLink]="['/chat', conv.id]"
                 (click)="selectedConversation = conv.id"
                 class="flex-1 min-w-0 cursor-pointer group">
                <p class="font-bold text-sm text-gray-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">{{ getDisplayName(conv) }}</p>
              </a>
            </div>
          }
        </div>
      </div>

      <!-- Chat panel -->
      <div class="flex-1 flex flex-col bg-white dark:bg-black"
           [class.hidden]="!selectedConversation && isMobile">
        <router-outlet />

        @if (!selectedConversation) {
          <div class="flex-1 flex flex-col items-center justify-center text-gray-400 dark:text-zinc-600">
            <div class="w-16 h-16 rounded-full bg-gray-100 dark:bg-zinc-900 flex items-center justify-center mb-4">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p class="font-black text-lg text-gray-900 dark:text-white">Select a message</p>
            <p class="text-sm mt-1">Choose from your existing conversations, or start a new one</p>
          </div>
        }
      </div>
    </div>
  `,
})
export class ChatListComponent implements OnInit {
  conversations: ConversationDTO[] = [];
  selectedConversation: number | null = null;
  loading = true;
  isMobile = false;
  private followingLookup = new Map<string, FollowUserSummaryDTO>();

  constructor(
    private chatApi: ChatApiService,
    private followApi: FollowApiService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.isMobile = window.innerWidth < 768;
  }

  ngOnInit(): void {
    // Sync selected conv from child route
    this.route.firstChild?.params.subscribe((params) => {
      const id = Number(params['conversationId']);
      this.selectedConversation = Number.isFinite(id) && id > 0 ? id : null;
    });

    if (!this.route.firstChild) {
      const parts = this.router.url.split('/');
      const id = Number(parts[parts.length - 1]);
      if (Number.isFinite(id) && id > 0) this.selectedConversation = id;
    }

    this.chatApi.getConversations().subscribe({
      next: (convs) => {
        this.conversations = convs;
        this.loading = false;
      },
      error: () => (this.loading = false),
    });

    this.followApi.getFollowingList().subscribe({
      next: (users) => {
        this.followingLookup = new Map(users.map((user) => [user.username, user]));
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

  getPartnerId(conv: ConversationDTO): number | null {
    const me = this.authService.currentUsername();
    const partnerUsername = conv.participantUsernames.find((n) => n !== me);
    if (!partnerUsername) return null;
    // This will be fetched asynchronously in goToProfile
    return null;
  }

  goToProfile(conv: ConversationDTO): void {
    const me = this.authService.currentUsername();
    const partnerUsername = conv.participantUsernames.find((n) => n !== me);

    if (!partnerUsername) return;

    const partner = this.followingLookup.get(partnerUsername);
    if (partner) {
      this.router.navigate(['/profile', partner.idUser]);
    }
  }
}


import { Injectable, NgZone } from '@angular/core';
import { Subject, BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../auth/auth.service';
import { MessageRequestDTO, MessageResponseDTO } from '../models/message.model';

export type SocketStatus = 'disconnected' | 'connecting' | 'connected' | 'reconnecting';

@Injectable({ providedIn: 'root' })
export class ChatSocketService {
  private socket: WebSocket | null = null;
  private messagesSubject = new Subject<MessageResponseDTO>();
  private statusSubject = new BehaviorSubject<SocketStatus>('disconnected');
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private intentionalClose = false;

  private static readonly MAX_RECONNECT_DELAY = 30_000;
  private reconnectAttempts = 0;

  messages$ = this.messagesSubject.asObservable();
  status$ = this.statusSubject.asObservable();

  constructor(private authService: AuthService, private ngZone: NgZone) {
    window.addEventListener('swf-logout', this.handleLogout);
  }

  connect(): void {
    // Clean up any existing socket that isn't OPEN
    if (this.socket) {
      if (this.socket.readyState === WebSocket.OPEN) return;
      // Socket stuck in CONNECTING or CLOSING — tear it down
      this.cleanupSocket();
    }

    const token = this.authService.getToken();
    if (!token) {
      console.warn('[ChatSocket] No JWT token, cannot connect');
      this.statusSubject.next('disconnected');
      return;
    }

    this.intentionalClose = false;
    const url = `${environment.wsUrl}?token=${encodeURIComponent(token)}`;
    console.log('[ChatSocket] Connecting to', url.replace(/token=.*/, 'token=<redacted>'));

    try {
      this.statusSubject.next(this.reconnectAttempts > 0 ? 'reconnecting' : 'connecting');
      this.socket = new WebSocket(url);
    } catch (e) {
      console.error('[ChatSocket] Failed to create WebSocket:', e);
      this.scheduleReconnect();
      return;
    }

    this.socket.onopen = () => {
      console.log('[ChatSocket] Connected');
      this.reconnectAttempts = 0;
      this.ngZone.run(() => this.statusSubject.next('connected'));
    };

    this.socket.onmessage = (event) => {
      this.ngZone.run(() => {
        try {
          const message: MessageResponseDTO = JSON.parse(event.data);
          this.messagesSubject.next(message);
        } catch {
          // ignore non-JSON frames
        }
      });
    };

    this.socket.onclose = (event) => {
      console.warn('[ChatSocket] Closed — code:', event.code, 'reason:', event.reason);
      this.ngZone.run(() => this.statusSubject.next('disconnected'));
      this.socket = null;
      if (!this.intentionalClose) {
        this.scheduleReconnect();
      }
    };

    this.socket.onerror = (event) => {
      console.error('[ChatSocket] Error:', event);
      // onclose will fire after onerror, reconnect is handled there
    };
  }

  sendMessage(payload: MessageRequestDTO): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(payload));
    } else {
      console.warn('[ChatSocket] Cannot send — socket not open (state:', this.socket?.readyState, ')');
    }
  }

  disconnect(): void {
    this.intentionalClose = true;
    this.cancelReconnect();
    this.cleanupSocket();
    this.statusSubject.next('disconnected');
  }

  isConnected(): boolean {
    return this.statusSubject.value === 'connected';
  }

  private cleanupSocket(): void {
    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onmessage = null;
      this.socket.onclose = null;
      this.socket.onerror = null;
      if (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING) {
        this.socket.close();
      }
      this.socket = null;
    }
  }

  private scheduleReconnect(): void {
    this.cancelReconnect();
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), ChatSocketService.MAX_RECONNECT_DELAY);
    this.reconnectAttempts++;
    this.statusSubject.next('reconnecting');
    console.log(`[ChatSocket] Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts})`);
    this.reconnectTimer = setTimeout(() => this.connect(), delay);
  }

  private cancelReconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private handleLogout = (): void => {
    this.disconnect();
  };
}

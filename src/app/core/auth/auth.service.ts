import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, of, switchMap, tap } from 'rxjs';
import { API } from '../api/api-config';
import { LoginRequest, RegisterRequest } from '../models/login-request.model';
import { UserResponseDTO } from '../models/user-response.model';

interface JwtPayload {
  sub: string;
  role: string;
  idUser: number;
  username: string;
  exp: number;
  [key: string]: unknown;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'swf_token';

  private tokenSignal = signal<string | null>(this.getStoredToken());
  private currentUserSignal = signal<UserResponseDTO | null>(null);

  isAuthenticated = computed(() => {
    const token = this.tokenSignal();
    if (!token) return false;
    const payload = this.decodeToken(token);
    if (!payload) return false;
    return payload.exp * 1000 > Date.now();
  });

  currentRole = computed(() => {
    const token = this.tokenSignal();
    if (!token) return null;
    const payload = this.decodeToken(token);
    return payload?.role ?? null;
  });

  isAdmin = computed(() => this.currentRole() === 'ADMIN');
  currentUser = computed(() => this.currentUserSignal());

  currentUserId = computed(() => {
    const user = this.currentUserSignal();
    if (user?.idUser) return user.idUser;
    const token = this.tokenSignal();
    if (!token) return null;
    const payload = this.decodeToken(token);
    return payload?.idUser ?? null;
  });

  currentUsername = computed(() => {
    const user = this.currentUserSignal();
    if (user?.account?.username) return user.account.username;
    const token = this.tokenSignal();
    if (!token) return null;
    const payload = this.decodeToken(token);
    return payload?.username ?? null;
  });

  currentFullName = computed(() => {
    const user = this.currentUserSignal();
    if (user) return `${user.firstName} ${user.lastName}`.trim();
    const token = this.tokenSignal();
    if (!token) return null;
    const payload = this.decodeToken(token);
    const first = payload?.['firstName'] as string | undefined;
    const last = payload?.['lastName'] as string | undefined;
    if (first && last) return `${first} ${last}`;
    return first || last || null;
  });

  constructor(private http: HttpClient, private router: Router) {
    if (this.isAuthenticated()) {
      this.refreshCurrentUser().subscribe();
    }
  }

  login(credentials: LoginRequest): Observable<string> {
    return this.http
      .post(API.auth.login, credentials, { responseType: 'text' })
      .pipe(
        tap((token) => this.storeToken(token)),
        switchMap((token) =>
          this.refreshCurrentUser().pipe(
            catchError(() => of(null)),
            switchMap(() => of(token))
          )
        )
      );
  }

  register(user: RegisterRequest): Observable<string> {
    return this.http
      .post(API.auth.register, user, { responseType: 'text' })
      .pipe(
        tap((token) => this.storeToken(token)),
        switchMap((token) =>
          this.refreshCurrentUser().pipe(
            catchError(() => of(null)),
            switchMap(() => of(token))
          )
        )
      );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.tokenSignal.set(null);
    this.currentUserSignal.set(null);
    window.dispatchEvent(new Event('swf-logout'));
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  refreshCurrentUser(): Observable<UserResponseDTO> {
    return this.http.get<UserResponseDTO>(API.users.me).pipe(
      tap((user) => this.currentUserSignal.set(user))
    );
  }

  private storeToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    this.tokenSignal.set(token);
  }

  private getStoredToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private decodeToken(token: string): JwtPayload | null {
    try {
      const payload = token.split('.')[1];
      const decoded = atob(payload);
      return JSON.parse(decoded);
    } catch {
      return null;
    }
  }
}

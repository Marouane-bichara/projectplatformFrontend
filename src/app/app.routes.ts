import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  // Public layout
  {
    path: '',
    loadComponent: () =>
      import('./shared/layout/public-layout.component').then((m) => m.PublicLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/public/home/home.component').then((m) => m.HomeComponent),
      },
      {
        path: 'login',
        canActivate: [guestGuard],
        loadComponent: () =>
          import('./features/public/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        canActivate: [guestGuard],
        loadComponent: () =>
          import('./features/public/register/register.component').then((m) => m.RegisterComponent),
      },
    ],
  },

  // Authenticated layout
  {
    path: '',
    loadComponent: () =>
      import('./shared/layout/dashboard-layout.component').then((m) => m.DashboardLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard-home/dashboard-home.component').then(
            (m) => m.DashboardHomeComponent
          ),
      },
      {
        path: 'chat',
        loadComponent: () =>
          import('./features/chat/chat-list/chat-list.component').then((m) => m.ChatListComponent),
        children: [
          {
            path: ':conversationId',
            loadComponent: () =>
              import('./features/chat/chat-room/chat-room.component').then(
                (m) => m.ChatRoomComponent
              ),
          },
        ],
      },
      {
        path: 'profile/:id',
        loadComponent: () =>
          import('./features/users/profile/profile.component').then((m) => m.ProfileComponent),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/users/profile/profile.component').then((m) => m.ProfileComponent),
      },
      {
        path: 'profile/edit',
        loadComponent: () =>
          import('./features/users/edit-profile/edit-profile.component').then(
            (m) => m.EditProfileComponent
          ),
      },
      {
        path: 'discover',
        loadComponent: () =>
          import('./features/users/discover-users/discover-users.component').then(
            (m) => m.DiscoverUsersComponent
          ),
      },
      {
        path: 'requests',
        loadComponent: () =>
          import('./features/users/follow-requests/follow-requests.component').then(
            (m) => m.FollowRequestsComponent
          ),
      },
      {
        path: 'follow-requests',
        loadComponent: () =>
          import('./features/users/follow-requests/follow-requests.component').then(
            (m) => m.FollowRequestsComponent
          ),
      },
      {
        path: 'following',
        loadComponent: () =>
          import('./features/users/following-list/following-list.component').then(
            (m) => m.FollowingListComponent
          ),
      },
      {
        path: 'admin',
        canActivate: [roleGuard],
        loadComponent: () =>
          import('./features/admin/admin-dashboard/admin-dashboard.component').then(
            (m) => m.AdminDashboardComponent
          ),
      },
    ],
  },

  // Fallback
  { path: '**', redirectTo: '' },
];

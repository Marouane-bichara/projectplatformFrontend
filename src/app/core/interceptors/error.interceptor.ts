import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const notification = inject(NotificationService);
  const isAuthRequest = req.url.includes('/api/auth/');

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Skip global handling for auth endpoints — components handle those
      if (!isAuthRequest) {
        const errorBody = error.error;
        const errorMsg = errorBody?.error || '';

        if (error.status === 401) {
          authService.logout();
          notification.error('Session expired. Please log in again.');
        } else if (error.status === 403) {
          const isChatUrl = req.url.includes('/api/chat/');
          if (isChatUrl) {
            notification.warning('Both users must follow each other to message.');
          } else {
            notification.error(errorMsg || 'You do not have permission to perform this action.');
          }
        } else if (error.status === 404) {
          notification.warning(errorMsg || 'The requested resource was not found.');
        } else if (error.status === 409) {
          notification.warning(errorMsg || 'Delete window expired');
        } else if (error.status === 0) {
          notification.error('Unable to reach the server. Please try again.');
        } else if (error.status >= 500) {
          console.error('Server error details:', error);
          notification.error(errorMsg || 'Server error. Please try again later.');
        }
      }

      return throwError(() => error);
    })
  );
};

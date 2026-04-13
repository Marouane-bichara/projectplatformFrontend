import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from '../api/api-config';
import { FollowUserSummaryDTO } from '../models/follow-user-summary.model';
import { FollowRequestResponseDTO } from '../models/follow-request-response.model';

@Injectable({ providedIn: 'root' })
export class FollowApiService {
  constructor(private http: HttpClient) {}

  searchUsers(query: string): Observable<FollowUserSummaryDTO[]> {
    const normalizedQuery = query.trim();
    const params = new HttpParams().set('query', normalizedQuery);
    return this.http.get<FollowUserSummaryDTO[]>(API.follows.search, { params });
  }

  sendFollowRequest(targetUserId: number): Observable<FollowRequestResponseDTO> {
    return this.http.post<FollowRequestResponseDTO>(API.follows.sendRequest(targetUserId), null);
  }

  getPendingRequests(): Observable<FollowRequestResponseDTO[]> {
    return this.http.get<FollowRequestResponseDTO[]>(API.follows.pending);
  }

  acceptRequest(requestId: number): Observable<FollowRequestResponseDTO> {
    return this.http.post<FollowRequestResponseDTO>(API.follows.accept(requestId), null);
  }

  rejectRequest(requestId: number): Observable<FollowRequestResponseDTO> {
    return this.http.post<FollowRequestResponseDTO>(API.follows.reject(requestId), null);
  }

  getFollowingList(): Observable<FollowUserSummaryDTO[]> {
    return this.http.get<FollowUserSummaryDTO[]>(API.follows.following);
  }
}

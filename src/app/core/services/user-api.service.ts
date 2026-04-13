import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from '../api/api-config';
import { UserResponseDTO } from '../models/user-response.model';
import { UserRequestDTO, UpdateUserRequestDTO } from '../models/user-request.model';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  constructor(private http: HttpClient) {}

  getMe(): Observable<UserResponseDTO> {
    return this.http.get<UserResponseDTO>(API.users.me);
  }

  getUserById(id: number): Observable<UserResponseDTO> {
    return this.http.get<UserResponseDTO>(API.users.byId(id));
  }

  getAllUsers(): Observable<UserResponseDTO[]> {
    return this.http.get<UserResponseDTO[]>(API.users.all);
  }

  searchUsers(term: string, key: 'query' | 'term' | 'q' | 'search' = 'query'): Observable<UserResponseDTO[]> {
    const normalized = term.trim();
    const params = new HttpParams().set(key, normalized);
    return this.http.get<UserResponseDTO[]>(API.users.search, { params });
  }

  updateUser(id: number, data: UpdateUserRequestDTO): Observable<UserResponseDTO> {
    return this.http.put<UserResponseDTO>(API.users.byId(id), data);
  }

  adminCreateUser(user: UserRequestDTO): Observable<UserResponseDTO> {
    return this.http.post<UserResponseDTO>(API.users.base, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(API.users.byId(id));
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from '../api/api-config';
import { UploadResponseDTO } from '../models/message.model';

@Injectable({ providedIn: 'root' })
export class UploadApiService {
  constructor(private http: HttpClient) {}

  uploadChatMedia(file: File): Observable<UploadResponseDTO> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<UploadResponseDTO>(API.chat.uploadMedia, formData);
  }
}

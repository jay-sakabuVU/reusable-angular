import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BackendService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  sendText(text: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/Text`, { text });
  }
}

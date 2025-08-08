import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private roleKey = 'userRole';
  constructor(private http: HttpClient) {}
  login(email: string, password: string): Observable<any> {
    return this.http.post<{ token: string; role: string; email: string }>(
      '/api/login',
      { email, password }
    );
  }

  setRole(role: string) {
    localStorage.setItem(this.roleKey, role);
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }
}

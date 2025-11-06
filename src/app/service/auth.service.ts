import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private storageKey = 'user';

  constructor() {}

  login(username: string, password: string): boolean {
    const storedUser = JSON.parse(localStorage.getItem(this.storageKey) || '{}');
    if (storedUser.username === username && storedUser.password === password) {
      localStorage.setItem('loggedIn', 'true');
      return true;
    }
    return false;
  }

  register(username: string, password: string) {
    const user = { username, password };
    localStorage.setItem(this.storageKey, JSON.stringify(user));
  }

  isAuthenticated(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }

  logout() {
    localStorage.removeItem('loggedIn');
  }
}

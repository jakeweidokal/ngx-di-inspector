import { Injectable, signal } from '@angular/core';

export interface UserSession {
  name: string;
  email: string;
  role: 'admin' | 'member';
}

/**
 * Global root singleton authentication service.
 * In a healthy app, all components share this exact instance and its reactive signals.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly user = signal<UserSession | null>({
    name: 'Alice Developer',
    email: 'alice@company.com',
    role: 'admin',
  });

  readonly isAuthenticated = signal<boolean>(true);

  updateName(newName: string): void {
    const current = this.user();
    if (current) {
      this.user.set({ ...current, name: newName });
    }
  }

  logout(): void {
    this.user.set(null);
    this.isAuthenticated.set(false);
  }
}

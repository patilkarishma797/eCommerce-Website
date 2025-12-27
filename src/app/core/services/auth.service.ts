import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FakestoreApiService } from '../api/fakestore-api.service';
import { StorageUtil } from '../utils/storage';
import { LoginRequest } from '../models/user.model';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
 private tokenKey = 'auth_token';
  isAuthenticated = signal<boolean>(!!StorageUtil.getItem(this.tokenKey));

  constructor(
    private api: FakestoreApiService,
    private router: Router
  ) {}

  login(credentials: LoginRequest) {
    return this.api.login(credentials).pipe(
      tap(response => {
        console.log(response,'user log')
        StorageUtil.setItem(this.tokenKey, response.token);
        this.isAuthenticated.set(true);
        this.router.navigate(['/products']);
      })
    );
  }

  logout(): void {
    StorageUtil.removeItem(this.tokenKey);
    this.isAuthenticated.set(false);
    this.router.navigate(['/login']);
    localStorage.removeItem('user')
  }

  getToken(): string | null {
        console.log(this.tokenKey)

    return StorageUtil.getItem(this.tokenKey);
  }
}

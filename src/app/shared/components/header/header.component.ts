import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  showSearch = false;
 constructor(
    public authService: AuthService,
    public cartService: CartService,
    private router: Router,
  ) {}

  logout(): void {
    this.authService.logout();
  }
//  user info 
showUserInfo(): void {
  const userData = localStorage.getItem('user');
  if (!userData) return;

  const user = JSON.parse(userData);

  Swal.fire({
    title: 'My Account',
    html: `
      <div style="text-align:center;">
        <div style="
          width:64px;
          height:64px;
          border-radius:50%;
          background:#B88E2F;
          color:#fff;
          display:flex;
          align-items:center;
          justify-content:center;
          font-size:26px;
          margin:0 auto 12px;
        ">
          ${user.username?.charAt(0).toUpperCase() || 'U'}
        </div>

        <p style="margin:4px 0;font-weight:600;">
          ${user.username || 'User'}
        </p>

       
      </div>
    `,
    showCloseButton: true,
    showConfirmButton: false,
    width: 320,
    background: '#fff',
    customClass: {
      popup: 'profile-swal'
    }
  });
}
isMobileMenuOpen = false;

toggleMobileMenu(): void {
  this.isMobileMenuOpen = !this.isMobileMenuOpen;
}
closeMobileMenu(): void {
  this.isMobileMenuOpen = false;
}
}

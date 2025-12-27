import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
 loginForm!: FormGroup;
  loading = false;
  error = '';
  constructor( private fb: FormBuilder,
    private authService: AuthService){
       this.loginForm = this.fb.group({
      username: ['mor_2314', [Validators.required]],
      password: ['83r5^_', [Validators.required]]
    });
    }
     onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      this.error = '';
      
      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          this.loading = false;
            localStorage.setItem(
          'user',
          JSON.stringify(this.loginForm.value)
        );
        },
        error: (err) => {
          this.loading = false;
          this.error = 'Login failed. Please check your credentials.';
          console.error('Login error:', err);
        }
      });
    }
  }
}

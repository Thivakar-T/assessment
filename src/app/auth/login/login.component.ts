import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMsg: string = '';
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  onSubmit() {
    if (this.loginForm.invalid) {
      this.errorMsg = 'Please enter a valid email and password.';
      return;
    }

    const { email, password } = this.loginForm.value;
    this.loading = true;
    this.errorMsg = '';

    this.authService.login(email, password).subscribe(
      (res: any) => {
        this.loading = false;
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);

        if (res.role === 'admin') {
          this.router.navigate(['/admin']);
        } else if (res.role === 'manager') {
          this.router.navigate(['/manager']);
        } else {
          this.router.navigate(['/member']);
        }
      },
      (error: any) => {
        this.loading = false;
        this.errorMsg =
          error?.error?.message || 'Login failed. Please try again.';
      }
    );
  }
}

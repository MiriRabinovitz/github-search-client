import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../services/apiService.service';
import { Router } from '@angular/router';



@Component({
  standalone: true,
  imports: [ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
  selector: 'Login',
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  @Output() loginSuccess = new EventEmitter<string>();

  constructor(private fb: FormBuilder, private service: ApiService, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onLogin() {
    if (!this.loginForm.valid) return;
    const { username, password } = this.loginForm.value;

    if (this.loginForm.valid) {
      debugger
      this.service.login(username, password).subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token); // שמירת JWT ב-localStorage
          this.loginSuccess.emit(username); // שולח את שם המשתמש ל־AppComponent
          console.log('Login successful, token saved.');
          this.router.navigate(['/search']);

        },
        error: (err) => {
          console.error('Login failed', err);
          alert('Login failed');

        }
      });
    }
  }
}
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    console.log('SignupComponent constructor called');
    console.log('AuthService:', this.authService);
  }

  ngOnInit(): void {
    console.log('SignupComponent ngOnInit called');


    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/movies']);
    }

    this.signupForm = this.fb.group({
      fullName: ['', [Validators.required]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [''],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    console.log('Signup form initialized:', this.signupForm);
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    console.log('==========================================');
    console.log('SIGNUP SUBMIT STARTED');
    console.log('==========================================');
    console.log('Form Valid:', this.signupForm.valid);
    console.log('Form Value:', this.signupForm.value);
    console.log('Is Loading:', this.isLoading);


    if (this.signupForm.invalid) {
      console.warn('Form is INVALID - stopping submission');
      Object.keys(this.signupForm.controls).forEach(key => {
        const control = this.signupForm.get(key);
        control?.markAsTouched();
        if (control?.invalid) {
          console.error(`Field "${key}" is invalid:`, control.errors);
        }
      });
      return;
    }

    console.log('Form is VALID - proceeding with API call');
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';


    const signupData = { ...this.signupForm.value };
    if (!signupData.phoneNumber || signupData.phoneNumber.trim() === '') {
      delete signupData.phoneNumber;
    }

    console.log('==========================================');
    console.log('CALLING API');
    console.log('==========================================');
    console.log('API Endpoint: /api/auth/signup');
    console.log('Request Data:', signupData);
    console.log('AuthService exists:', !!this.authService);

    this.authService.signup(signupData).subscribe({
      next: (response) => {
        console.log('==========================================');
        console.log('API SUCCESS RESPONSE');
        console.log('==========================================');
        console.log('Response:', response);
        this.isLoading = false;
        this.successMessage = response.message || 'Account created successfully!';

        setTimeout(() => {
          console.log('Navigating to login page...');
          this.router.navigate(['/auth/login']);
        }, 2000);
      },
      error: (error) => {
        console.log('==========================================');
        console.error('API ERROR RESPONSE');
        console.log('==========================================');
        console.error('Full Error Object:', error);
        console.error('Error Status:', error.status);
        console.error('Error Message:', error.message);
        console.error('Error Body:', error.error);

        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Registration failed. Please try again.';
      },
      complete: () => {
        console.log('==========================================');
        console.log('API CALL COMPLETED');
        console.log('==========================================');
      }
    });
  }
}
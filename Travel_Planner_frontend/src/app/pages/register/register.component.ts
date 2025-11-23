import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
   imports: [ReactiveFormsModule, CommonModule,RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'

})
export class RegisterComponent implements OnInit {
  form!: FormGroup;
  serverError = '';
  toastMessage: string | null = null;


  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.authService.register(this.form.value).subscribe({
      next: res => {
        alert(res);
        this.router.navigate(['/login']);
      },
      error: err => {
        this.showToast(err?.error?.message || 'Erreur lors de l’inscription');
      }
    });
  }


  showToast(message: string) {
  this.toastMessage = message;

  setTimeout(() => {
    this.toastMessage = null;
  }, 3000); // disparaît après 3 sec
}
}

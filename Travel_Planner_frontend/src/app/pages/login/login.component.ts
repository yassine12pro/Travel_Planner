import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { TokenStorageService } from '../../services/token-storage.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,

   imports: [ReactiveFormsModule, CommonModule,RouterModule],
  templateUrl: './login.component.html',
    styleUrl: './login.component.css'

})
export class LoginComponent implements OnInit {
  form!: FormGroup;
  serverError = '';
    toastMessage: string | null = null;


  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tokenStorage: TokenStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      motDePasse: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.serverError = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.authService.login(this.form.value).subscribe({
      next: (resp) => {
        this.tokenStorage.saveAuth(resp);

        // Rediriger vers la page protégée (dashboard par ex)
        this.router.navigate(['/dashboard']);

      },
      error: (err) => {
        console.error(err);
        this.showToast(err?.error?.message || 'Erreur lors de la connexion');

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

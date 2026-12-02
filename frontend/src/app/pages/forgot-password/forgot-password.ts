import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslationService } from '../../services/translation.service';

type ResetStep = 'email' | 'code' | 'password' | 'success';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  private readonly translation = inject(TranslationService);

  t(key: string): string {
    return this.translation.translate(key);
  }

  // Demo mode: for testing the UI only.
  // Set to false when connecting the real backend.
  readonly demoMode = true;

  step: ResetStep = 'email';

  email = '';
  verificationCode = '';
  newPassword = '';
  confirmPassword = '';

  showPassword = false;
  showConfirmPassword = false;
  loading = false;

  message = '';
  error = '';

  constructor(private router: Router) {}

  sendVerificationCode(): void {
    this.clearMessages();

    const normalizedEmail = this.email.trim();

    if (!normalizedEmail) {
      this.error = this.t('fpMsgEmail');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      this.error = this.t('fpMsgEmailBad');
      return;
    }

    this.email = normalizedEmail;

    if (this.demoMode) {
      this.message =
        this.t('fpMsgDemo1');
      this.step = 'code';
      return;
    }

    this.error = this.t('fpMsgApi');
  }

  verifyCode(): void {
    this.clearMessages();

    if (!this.verificationCode.trim()) {
      this.error = this.t('fpMsgCode');
      return;
    }

    if (this.demoMode) {
      this.message =
        this.t('fpMsgDemo2');
      this.step = 'password';
      return;
    }

    this.error = this.t('fpMsgCodeApi');
  }

  resetPassword(): void {
    this.clearMessages();

    if (this.newPassword.length < 8) {
      this.error = this.t('fpMsgPwMin');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      this.error = this.t('fpMsgNoMatch');
      return;
    }

    if (this.demoMode) {
      this.message =
        this.t('fpMsgDemo3');
      this.step = 'success';
      return;
    }

    this.error = this.t('fpMsgApi');
  }

  backToEmail(): void {
    this.step = 'email';
    this.verificationCode = '';
    this.newPassword = '';
    this.confirmPassword = '';
    this.clearMessages();
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  private clearMessages(): void {
    this.error = '';
    this.message = '';
  }
}
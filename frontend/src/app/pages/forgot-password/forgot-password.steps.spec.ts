import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { TranslationService } from '../../services/translation.service';
import { ForgotPassword } from './forgot-password';

describe('ForgotPassword steps (demo mode)', () => {
  let component: ForgotPassword;
  let translation: TranslationService;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [ForgotPassword],
      providers: [provideRouter([])],
    });
    translation = TestBed.inject(TranslationService);
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component = TestBed.createComponent(ForgotPassword).componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('starts on the email step', () => {
    expect(component.step).toBe('email');
  });

  it('asks for an email when it is empty', () => {
    component.email = '   ';
    component.sendVerificationCode();

    expect(component.step).toBe('email');
    expect(component.error).toBe(translation.translate('fpMsgEmail'));
  });

  it('rejects an invalid email', () => {
    component.email = 'bad@email';
    component.sendVerificationCode();

    expect(component.step).toBe('email');
    expect(component.error).toBe(translation.translate('fpMsgEmailBad'));
  });

  it('moves to the code step with a trimmed email', () => {
    component.email = '  ahmed@example.com ';
    component.sendVerificationCode();

    expect(component.step).toBe('code');
    expect(component.email).toBe('ahmed@example.com');
    expect(component.error).toBe('');
  });

  it('needs a code before moving on', () => {
    component.step = 'code';
    component.verificationCode = ' ';
    component.verifyCode();

    expect(component.step).toBe('code');
    expect(component.error).toBe(translation.translate('fpMsgCode'));
  });

  it('moves to the password step after a code is entered', () => {
    component.step = 'code';
    component.verificationCode = '123456';
    component.verifyCode();

    expect(component.step).toBe('password');
  });

  it('rejects short passwords and mismatched passwords', () => {
    component.step = 'password';
    component.newPassword = 'short';
    component.confirmPassword = 'short';
    component.resetPassword();
    expect(component.error).toBe(translation.translate('fpMsgPwMin'));

    component.newPassword = 'LongEnough1';
    component.confirmPassword = 'Different1';
    component.resetPassword();
    expect(component.error).toBe(translation.translate('fpMsgNoMatch'));
    expect(component.step).toBe('password');
  });

  it('reaches the success step with matching passwords', () => {
    component.step = 'password';
    component.newPassword = 'LongEnough1';
    component.confirmPassword = 'LongEnough1';
    component.resetPassword();

    expect(component.step).toBe('success');
    expect(component.error).toBe('');
  });

  it('goes back to email and clears the sensitive fields', () => {
    component.step = 'password';
    component.verificationCode = '123456';
    component.newPassword = 'LongEnough1';
    component.confirmPassword = 'LongEnough1';

    component.backToEmail();

    expect(component.step).toBe('email');
    expect(component.verificationCode).toBe('');
    expect(component.newPassword).toBe('');
    expect(component.confirmPassword).toBe('');
  });

  it('goes to login', () => {
    component.goToLogin();

    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  });
});

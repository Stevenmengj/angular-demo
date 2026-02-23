import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { By } from '@angular/platform-browser';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login, NoopAnimationsModule],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have loginForm with username and password', () => {
    expect(component.loginForm).toBeDefined();
    expect(component.loginForm.get('username')).toBeDefined();
    expect(component.loginForm.get('password')).toBeDefined();
  });

  it('should have selectedTabIndex', () => {
    expect(component.selectedTabIndex).toBe(0);
  });

  it('should validate username as required', () => {
    const username = component.loginForm.get('username');
    username?.setValue('');
    expect(username?.valid).toBe(false);
    expect(username?.hasError('required')).toBe(true);
  });

  it('should validate password as required', () => {
    const password = component.loginForm.get('password');
    password?.setValue('');
    expect(password?.valid).toBe(false);
    expect(password?.hasError('required')).toBe(true);
  });

  it('should have onLoginSubmit method', () => {
    expect(component.onLoginSubmit).toBeDefined();
    expect(typeof component.onLoginSubmit).toBe('function');
  });

  it('should have openDialog method', () => {
    expect(component.openDialog).toBeDefined();
    expect(typeof component.openDialog).toBe('function');
  });

  it('should have openRegisterModal method', () => {
    expect(component.openRegisterModal).toBeDefined();
    expect(typeof component.openRegisterModal).toBe('function');
  });

  it('should render top-nav', () => {
    fixture.detectChanges();
    const topNav = fixture.debugElement.query(By.css('top-nav'));
    expect(topNav).toBeTruthy();
  });

  it('should render login form', () => {
    fixture.detectChanges();
    const form = fixture.debugElement.query(By.css('form'));
    expect(form).toBeTruthy();
  });

  it('should render common-footer', () => {
    fixture.detectChanges();
    const footer = fixture.debugElement.query(By.css('common-footer'));
    expect(footer).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LoginService } from './login';
import { userInfo } from '../../models/userInfo';
import { SHOW_LOADING } from '../../interceptors/loading';
import { HttpContext } from '@angular/common/http';

describe('LoginService', () => {
  let service: LoginService;
  let httpMock: HttpTestingController;

  const mockUser: userInfo = {
    id: 1,
    username: 'testuser',
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    image: 'https://example.com/avatar.jpg',
    accessToken: 'mock-token',
    refreshToken: 'mock-refresh-token'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [LoginService]
    });

    service = TestBed.inject(LoginService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login successfully', () => {
    const credentials = { username: 'testuser', password: 'password123' };
    
    service.authLogin(credentials).subscribe(user => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne('https://fakestoreapi.com/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(credentials);
    expect(req.request.context.get(SHOW_LOADING)).toBe(true);
    req.flush(mockUser);
  });

  it('should handle login error and return null', () => {
    const credentials = { username: 'wrong', password: 'wrong' };
    
    service.authLogin(credentials).subscribe(user => {
      expect(user).toBeNull();
    });

    const req = httpMock.expectOne('https://fakestoreapi.com/auth/login');
    req.error(new ProgressEvent('Unauthorized'), { status: 401, statusText: 'Unauthorized' });
  });

  it('should send correct request body', () => {
    const credentials = { username: 'test', password: 'test123' };
    
    service.authLogin(credentials).subscribe();

    const req = httpMock.expectOne('https://fakestoreapi.com/auth/login');
    expect(req.request.body).toEqual(credentials);
    req.flush(mockUser);
  });
});

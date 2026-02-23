import { TestBed } from '@angular/core/testing';
import { LoadingService } from './loading';

describe('LoadingService', () => {
  let service: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LoadingService]
    });
    service = TestBed.inject(LoadingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial loading state as false', () => {
    expect(service.loading()).toBe(false);
  });

  it('should show loading', () => {
    service.show();
    expect(service.loading()).toBe(true);
  });

  it('should hide loading', () => {
    service.show();
    expect(service.loading()).toBe(true);
    
    service.hide();
    expect(service.loading()).toBe(false);
  });

  it('should handle multiple show/hide calls', () => {
    service.show();
    service.show();
    expect(service.loading()).toBe(true);
    
    service.hide();
    expect(service.loading()).toBe(false);
    
    service.hide();
    expect(service.loading()).toBe(false);
  });
});

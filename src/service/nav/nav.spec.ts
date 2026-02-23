import { TestBed } from '@angular/core/testing';
import { NavCataService } from './nav';

describe('NavCataService', () => {
  let service: NavCataService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [NavCataService]
    });
    service = TestBed.inject(NavCataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

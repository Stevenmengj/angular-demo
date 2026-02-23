import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SearchProductService } from './search';
import { ProductListResponse } from '../../models/cataProd';

describe('SearchProductService', () => {
  let service: SearchProductService;
  let httpMock: HttpTestingController;

  const mockResponse: ProductListResponse = {
    products: [],
    total: 0,
    skip: 0,
    limit: 0
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SearchProductService]
    });

    service = TestBed.inject(SearchProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should search products with query', () => {
    const params = { q: 'phone', page: 1, limit: 10 };
    
    service.getProduct(params).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('https://dummyjson.com/products/search?q=phone&page=1&limit=10');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle empty search query', () => {
    const params = { q: '', page: 1, limit: 10 };
    
    service.getProduct(params).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('https://dummyjson.com/products/search?q=&page=1&limit=10');
    req.flush(mockResponse);
  });

  it('should handle error and return empty response', () => {
    const params = { q: 'test' };
    
    service.getProduct(params).subscribe(response => {
      expect(response.products).toEqual([]);
      expect(response.total).toBe(0);
    });

    const req = httpMock.expectOne('https://dummyjson.com/products/search?q=test');
    req.error(new ProgressEvent('Network error'));
  });

  it('should pass correct params to request', () => {
    const params = { q: 'laptop', page: 2, limit: 20 };
    
    service.getProduct(params).subscribe();

    const req = httpMock.expectOne(req => {
      return req.url === 'https://dummyjson.com/products/search' &&
             req.params.get('q') === 'laptop' &&
             req.params.get('page') === '2' &&
             req.params.get('limit') === '20';
    });
    req.flush(mockResponse);
  });
});

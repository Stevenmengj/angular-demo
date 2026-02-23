import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CateProductService } from './category';
import { ProductListResponse } from '../../models/cataProd';

describe('CateProductService', () => {
  let service: CateProductService;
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
      providers: [CateProductService]
    });

    service = TestBed.inject(CateProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch products by category', () => {
    const category = 'electronics';
    const params = { page: 1, limit: 10 };
    
    service.getProduct(category, params).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('https://dummyjson.com/products/category/electronics?page=1&limit=10');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle different categories', () => {
    const categories = ['electronics', 'clothing', 'food'];
    
    categories.forEach(category => {
      service.getProduct(category, {}).subscribe();

      const req = httpMock.expectOne(`https://dummyjson.com/products/category/${category}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  it('should handle error and return empty response', () => {
    const category = 'unknown';
    
    service.getProduct(category, {}).subscribe(response => {
      expect(response.products).toEqual([]);
      expect(response.total).toBe(0);
    });

    const req = httpMock.expectOne('https://dummyjson.com/products/category/unknown');
    req.error(new ProgressEvent('Network error'));
  });

  it('should pass pagination params', () => {
    const category = 'electronics';
    const params = { page: 2, limit: 20 };
    
    service.getProduct(category, params).subscribe();

    const req = httpMock.expectOne(req => {
      return req.url === `https://dummyjson.com/products/category/${category}` &&
             req.params.get('page') === '2' &&
             req.params.get('limit') === '20';
    });
    req.flush(mockResponse);
  });
});

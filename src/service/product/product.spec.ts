import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product';
import { prodInfo } from '../../models/commonProd.model';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const mockProducts: prodInfo[] = [
    { id: 1, image: 'img1.jpg', title: 'Product 1', price: 10 },
    { id: 2, image: 'img2.jpg', title: 'Product 2', price: 20 }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch products without params', () => {
    service.getProduct().subscribe(products => {
      expect(products).toEqual(mockProducts);
    });

    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });

  it('should fetch products with params', () => {
    const params = { page: 1, limit: 10 };
    
    service.getProduct(params).subscribe(products => {
      expect(products.length).toBe(2);
      // 验证 id 被修改（页码 + id）
      expect(products[0].id).toBe(11); // '1' + '1' = 11
    });

    const req = httpMock.expectOne('https://fakestoreapi.com/products?page=1&limit=10');
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });

  it('should handle error and return empty array', () => {
    service.getProduct().subscribe(products => {
      expect(products).toEqual([]);
    });

    const req = httpMock.expectOne('https://fakestoreapi.com/products');
    req.error(new ProgressEvent('Network error'));
  });
});

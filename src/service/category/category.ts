import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';
import { ProductListResponse } from '../../models/cataProd';

@Injectable({
  providedIn: 'root',
})
export class CateProductService {
  private http = inject(HttpClient);

  getProduct(category: string, params: Record<string, number>): Observable<ProductListResponse> {
    return this.http.get<ProductListResponse>(`https://dummyjson.com/products/category/${category}`, { params }).pipe(
      tap(data => console.log('拉到数据:', data)),  // 观察
      catchError(error => {
        console.error('API 错误:', error);
        return of({
          products: [],
          total: 0,
          skip: 0,
          limit: 0
        });  // 错误返回空数据
      })
    );
  }
}

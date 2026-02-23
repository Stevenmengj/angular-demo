import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';
import { ProductListResponse } from '../../models/cataProd';

@Injectable({
  providedIn: 'root',
})
export class SearchProductService {
  private http = inject(HttpClient);

  getProduct(params: Record<string, number | string>): Observable<ProductListResponse> {
    console.log('canshu', params)
    return this.http.get<ProductListResponse>(`https://dummyjson.com/products/search`, {params}).pipe(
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

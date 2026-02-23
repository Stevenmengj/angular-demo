import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { prodInfo } from '../../models/commonProd.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/products';

  getProduct(params?: Record<string, number>): Observable<prodInfo[]> {
    return this.http.get<prodInfo[]>(this.apiUrl, { 
      params
    }).pipe(
      map(data => {
        if (params && params['page']) {
          // 给每个产品的 id 加上页码偏移，避免重复
          data.forEach(item => {
            item.id = Number(params['page'] + '' + item.id);
          });
        }
        return data;
      }),
      tap(data => console.log('拉到数据:', data)),  // 观察
      catchError(error => {
        console.error('API 错误:', error);
        return of([]);  // 错误返回空数据
      })
    );
  }
}

import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of, tap } from 'rxjs';
import { navCata } from '../../models/navCata';

@Injectable({
  providedIn: 'root',
})
export class NavCataService {
  private http = inject(HttpClient);
  private apiUrl = 'https://dummyjson.com/products/categories';
  
  navData = signal<navCata[]>([])

  private fetchNavCata():void {
    this.http.get<navCata[]>(this.apiUrl).pipe(
      map(data => {
        data.forEach(d => {
          d.url = d.url.replace('https://dummyjson.com/products', '')
          return d
        });
        return data.slice(0, 8)
      }),
      tap(data => console.log('拉到数据:', data)),  // 观察
      catchError(error => {
        console.error('API 错误:', error);
        return of([]);  // 错误返回空数据
      })
    ).subscribe({
      next: (data) => {
        this.navData.set(data)
      }
    });
  }

  getNavData () {
    return this.navData.asReadonly()
  }

  reFreshNavData () {
    this.fetchNavCata()
  }

  constructor() {
    this.reFreshNavData()
  }
}

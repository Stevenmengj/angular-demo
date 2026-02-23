import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { userInfo } from '../../models/userInfo';
import { SHOW_LOADING } from '../../interceptors/loading';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private http = inject(HttpClient);
  private apiUrl = 'https://fakestoreapi.com/auth/login';

  authLogin(params: { username: string, password: string }): Observable<userInfo|null> {
    return this.http.post<userInfo>(this.apiUrl, params, {
      context: new HttpContext().set(SHOW_LOADING, true)
    }).pipe(
      tap(data => console.log('拉到数据:', data)),  // 观察
      catchError(error => {
        console.error('API 错误:', error);
        return of(null);  // 错误返回空数据
      })
    );
  }
}

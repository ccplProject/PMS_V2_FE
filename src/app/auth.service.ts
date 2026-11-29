import { Injectable } from '@angular/core';
import { Observable, Subject, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { HttpHeaders } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }
  base_url = environment.base_url;
  private authChangedSubject = new Subject<void>();
  authChanged$ = this.authChangedSubject.asObservable();

  notifyAuthChanged(): void {
    this.authChangedSubject.next();
  }
  login(article: any): Observable<any> {
    let httpHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache'
    });
    let options = {
      headers: httpHeaders
    };
    return this.http.post<any>(this.base_url + '/auth/login', article, options);
  }

  resetPassword(data: any): Observable<any> {
    return this.http.post(this.base_url + '/registration/resetPassword', data).pipe(map((res) => res),
      catchError((error) => {
        return throwError(error);
      })
    )
  }

  forgetPassword(data: any): Observable<any> {
    return this.http.post(this.base_url + '/registration/forgotPassword', data).pipe(map((res) => res),
      catchError((error) => {
        return throwError(error);
      })
    )
  }

}

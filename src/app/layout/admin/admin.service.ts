import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import {environment} from '../../../environments/environment'
@Injectable({
  providedIn: 'root'
})
export class AdminService {
  [x: string]: any;
  // API 
   url = environment.base_url;
  constructor(private http: HttpClient) { }

  getNotification(): Observable<any> {
    return this.http.get(this.url + '/notification').pipe(map((res) => res),
    catchError((error) => {
      return throwError(error);
    })
    )
  }
}

import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class SectionletterService {
  // Variable for handleError
  [x: string]: any;
  // API 
  // url = "http://localhost:4000/user-defination";
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  getData(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/LetterContentData', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error);
      })
    )
  }

  getDataone(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/LetterContentDataExpenditure', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error);
      })
    )
  }

  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/LetterAddData', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error);
      })
    )
  }

  postDataone(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/LetterAddDataExpenditure', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error); 
      })
    )
  }

  generate(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/generateLetter', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error);
      })
    )
  }

 generatesecond(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/generateLetter2', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error);
      })
    )
  }

  generateone(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/generateLetterExpenditure', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error);
      })
    )
  }

   generateone2(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/generateLetterExpenditure2', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        return throwError(error);
      })
    )
  }

}

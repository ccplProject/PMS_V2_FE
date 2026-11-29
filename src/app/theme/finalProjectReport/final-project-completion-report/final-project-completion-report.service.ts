import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

@Injectable()
export class FinalProjectCompletionReportService {
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  getCompletionStatus(tranNo: any): Observable<any> {
    return this.http.get(`${this.url}/project-reports/completionStatus/${tranNo}`).pipe(
      catchError((error) => throwError(() => error))
    );
  }

  postData(data: any): Observable<any> {
    return this.http.post(`${this.url}/project-reports/finalInsert`, data).pipe(
      map((res) => res),
      catchError((error) => throwError(() => error))
    );
  }

  getFormData(id: any): Observable<any> {
    return this.getCompletionStatus(id);
  }
}

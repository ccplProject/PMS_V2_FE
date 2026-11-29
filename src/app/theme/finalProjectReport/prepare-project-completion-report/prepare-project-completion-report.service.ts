import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment';

@Injectable()
export class PrepareProjectCompletionReportService {
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  getCompletionList(filters: { empCode?: number; deptCode?: number; roleCode?: number }): Observable<any[]> {
    return this.http.post<any[]>(`${this.url}/project-reports/completionList`, filters).pipe(
      catchError((error) => {
        Swal.fire('Error', error?.error?.message || 'Failed to load completion report projects.', 'error');
        return throwError(() => error);
      })
    );
  }

  postData(data: any): Observable<any> {
    return this.http.post(`${this.url}/project-reports/finalInsert`, data).pipe(
      catchError((error) => {
        Swal.fire('Error', error?.error?.message || 'Please Input Proper Data !', 'error');
        return throwError(() => error);
      })
    );
  }

  getFormData(id: any): Observable<any> {
    return this.http.get(`${this.url}/project-reports/completionStatus/${id}`).pipe(
      catchError((error) => throwError(() => error))
    );
  }
}

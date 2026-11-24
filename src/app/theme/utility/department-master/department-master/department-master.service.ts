import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
@Injectable({
  providedIn: 'root'
})
export class DepartmentMasterService {
  // Variable for handleError
  [x: string]: any;
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  insertData(data: any): Observable<any> {
    return this.http.post(this.url + '/department/insert', data).pipe();
  }

  insertFA(data: any): Observable<any> {
    return this.http.post(this.url + '/funding-agency/insert', data).pipe();
  }

  getedit(): Observable<any> {
    return this.http.get(this.url + '/department/data').pipe(catchError(this.handleError));
  }


  // For append data
  getFormData(CODE: any): Observable<any> {
    return this.http.get(this.url + '/department/edit/' + CODE).pipe(catchError(this.handleError));
  }
  updateRoleData(data: any): Observable<any> {
    return this.http.post(this.url + '/department/update', data).pipe();
  }
}

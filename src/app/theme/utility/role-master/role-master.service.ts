import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class RoleMasterService {
  // Variable for handleError
  [x: string]: any;
  url = environment.base_url;
  constructor(private http: HttpClient) { }


  insertData(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/insert_roles', data).pipe();
  }

  insertFA(data: any): Observable<any> {
    return this.http.post(this.url + '/funding-agency/insert', data).pipe();
  }

  getedit(): Observable<any> {
    return this.http.get(this.url + '/user-defination/master/role').pipe(catchError(this.handleError));
  }
  // getRoleList():Observable<any>{
  //   return this.http.get(this.url+'/user-defination/roles').pipe();
  // }

  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/user-defination/editRole/' + id).pipe(catchError(this.handleError));
  }

  getFundingData(id: any): Observable<any> {
    return this.http.get(this.url + '/funding-agency/edit/' + id).pipe(catchError(this.handleError));
  }
  updateFundingData(data: any): Observable<any> {
    return this.http.post(this.url + '/funding-agency/update', data).pipe();
  }
  updateRoleData(data: any): Observable<any> {
    return this.http.post(this.url + '/user-defination/update_roles', data).pipe();
  }
}

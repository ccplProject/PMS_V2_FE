import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HeadMasterService {
  [x: string]: any;
  url = environment.base_url;

  constructor(private http: HttpClient) { }


  insertData(data: any): Observable<any> {
    return this.http.post(this.url + '/item-head/insert', data).pipe();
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
    return this.http.get(this.url + '/item-head/edit/' + id).pipe(catchError(this.handleError));
  }
  updateRoleData(data: any): Observable<any> {
    return this.http.post(this.url + '/item-head/update', data).pipe();
  }
}

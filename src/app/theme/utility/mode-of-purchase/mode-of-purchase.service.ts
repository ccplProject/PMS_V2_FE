import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
@Injectable({
    providedIn: 'root'
})
export class ModeOfPurchaseService {
    // Variable for handleError
    [x: string]: any;
    url = environment.base_url;
    constructor(private http: HttpClient) { }

    insertData(data: any): Observable<any> {
        return this.http.post(this.url + '/purchase-modes/insert', data).pipe();
    }



    getedit(): Observable<any> {
        return this.http.get(this.url + '/purchase-modes/allPurchaseModes').pipe(catchError(this.handleError));
    }
    // getRoleList():Observable<any>{
    //   return this.http.get(this.url+'/user-defination/roles').pipe();
    // }

    // For append data
    getFormData(CODE: any): Observable<any> {
        return this.http.get(this.url + '/purchase-modes/edit/' + CODE).pipe(catchError(this.handleError));
    }
    updateRoleData(data: any): Observable<any> {
        return this.http.post(this.url + '/purchase-modes/update', data).pipe();
    }
}

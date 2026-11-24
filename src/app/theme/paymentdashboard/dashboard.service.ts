import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../environments/environment' 
@Injectable()
export class DashboardService {
    // Variable for handleError
    [x: string]: any;
    // API
    url = environment.base_url;

    constructor(private http: HttpClient) { }
    getsuccessful(userid): Observable<any> {
         return this.http.get(this.url + '/payment/success'+userid).pipe(catchError(this.handleError));
    }
    loadProject1(): Observable<any> {
        return this.http.get(this.url + '/dashboard/Project1').pipe(catchError(this.handleError));
    }
    loadFunding(): Observable<any> {
        return this.http.get(this.url + '/dashboard/loadFunding').pipe(catchError(this.handleError));
    }
    loadFundingGrant(): Observable<any> {
        return this.http.get(this.url + '/dashboard/GrantFunding').pipe(catchError(this.handleError));
    }
    loadDepartment(): Observable<any> {
        return this.http.get(this.url + '/dashboard/department').pipe(catchError(this.handleError));
    }
    loadDepartmentGrant(): Observable<any> {
        return this.http.get(this.url + '/dashboard/Grantdepartment').pipe(catchError(this.handleError));
    }
    loadScheme(): Observable<any> {
        return this.http.get(this.url + '/dashboard/scheme').pipe(catchError(this.handleError));
    }
    loadSchemeGrant(): Observable<any> {
        return this.http.get(this.url + '/dashboard/GrantScheme').pipe(catchError(this.handleError));
    }
    loadPi(): Observable<any> {
        return this.http.get(this.url + '/dashboard/pi').pipe(catchError(this.handleError));
    }
    GrantPI(): Observable<any> {
        return this.http.get(this.url + '/dashboard/GrantPI').pipe(catchError(this.handleError));
    }

    // getsuccessful(usercode: any): Observable<any> {
    //     return this.http.get(this.url + 'payment/success' + usercode).pipe(catchError(this.handleError));
    // }
    getunsuccessful(usercode: any): Observable<any> {
        return this.http.get(this.url + 'payment/unsuccess' + usercode).pipe(catchError(this.handleError));
    }
    getsuccessfulnotprint(usercode: any): Observable<any> {
        return this.http.get(this.url + 'payment/Notprinted' + usercode).pipe(catchError(this.handleError));
    }

    // dashboard values for total projects
    getrecords(value: any): Observable<any> {
        // //
        return this.http.get(this.url + '/dashboard/allProjects', value).pipe(catchError(this.handleError));
       }
       // dashboard values for tech comittee
      gettechComittee(value: any): Observable<any> {
        // //
        return this.http.get(this.url + '/dashboard/techComittee', value).pipe(catchError(this.handleError));
       }
       // dashboard values for finance department
      getfinanceDept(value: any): Observable<any> {
        // //
        return this.http.get(this.url + '/dashboard/finance', value).pipe(catchError(this.handleError));
       }
       // dashboard values for project department
      getprojectDept(value: any): Observable<any> {
        // //
        return this.http.get(this.url + '/dashboard/projectDept', value).pipe(catchError(this.handleError));
       }
}
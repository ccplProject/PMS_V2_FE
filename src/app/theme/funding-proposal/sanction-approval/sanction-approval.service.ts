import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class SanctionApprovalService {
  // Variable for handleError
  [x: string]: any;
  // API 
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/SanctionApproval/insert', data).pipe(map((res) => res),
      catchError((error) => {

        Swal.fire("info", "Work in progress!!", "info");
        return throwError(error);
      })
    )
  }
  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/SanctionApproval/' + id).pipe(catchError(this.handleError));
  }

  getAgencyData(id: any): Observable<any> {
    return this.http.get(this.url + '/funding-agencies/tranzero/' + id).pipe(catchError(this.handleError));
  }

  getStatusone(): Observable<any> {
    return this.http.get(this.url + '/funding-agencies/oneStatus/').pipe(catchError(this.handleError));
  }

  getinchargeData(): Observable<any> {
    return this.http.get(this.url + '/user-defination/projectIncharge').pipe(catchError(this.handleError));
  }
  //Updation Operation
  updateData(data): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudget', data).pipe(map((res) => res),
      catchError((error) => {
        return throwError(error);
      })
    )
  }

  updateData2(data): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudget', data).pipe(map((res) => res),
      catchError((error) => {
        // sanctionBudget2
        return throwError(error);
      })
    )
  }

  updateDataHOD(data): Observable<any> {
    return this.http.put(this.url + '/sanction-approval/updateHOD', data);
  }
  approveDataHOD(data): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudgetHOD', data).pipe(map((res) => res),
      catchError((error) => {
        return throwError(error);
      })
    )
  }
  approveDataTable(data): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudgetTable', data).pipe(map((res) => res),
      catchError((error) => {
        return throwError(error);
      })
    )
  }
  rejectDataHOD(data): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudgetHOD', data).pipe(map((res) => res),
      catchError((error) => {
        return throwError(error);
      })
    )
  }
  //Deletion Operation
  deleteData(id: any): Observable<any> {
    return this.http.delete(this.url + '/SanctionApproval/delete/' + id).pipe(catchError(this.handleError));
  }


}



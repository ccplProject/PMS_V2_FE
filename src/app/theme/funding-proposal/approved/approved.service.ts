import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class ApprovedService {
  // Variable for handleError
  [x: string]: any;
  // API 
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/approved/insert', data).pipe(map((res) => res),
      catchError((error) => {
       
        return throwError(error);
      })
    )
  }
  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/approved/' + id).pipe(catchError(this.handleError));
  }

  getShannelData(id: any): Observable<any> {
    return this.http.get(this.url + '/Channeledit/' + id).pipe(catchError(this.handleError));
  }
  //Updation Operation
  updateData(data): Observable<any> {
    return this.http.put(this.url + '/proposal/allocateupdate', data);
  }

  updateDatatable(data): Observable<any> {
    return this.http.put(this.url + '/proposal/allocatechannelApprovalTable', data);
  }
  updateData1(data): Observable<any> {
    return this.http.put(this.url + '/proposal/approveRejectHOD', data);
  }
  //Deletion Operation
  deleteData(id: any): Observable<any> {
    return this.http.delete(this.url + '/approved/delete/' + id).pipe(catchError(this.handleError));
  }

  //Insertion Operation
  approve(data: any): Observable<any> {
    return this.http.post(this.url + '/proposal/approve', data).pipe(map((res) => res),
      catchError((error) => {
     
        return throwError(error);
      })
    )
  }
  
  postBudgetData(data: any): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudget', data).pipe(map((res) => res),
      catchError((error) => {
       
        return throwError(error);
      })
    )
  }

  postBudgetHODData(data: any): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudgetHOD', data).pipe(map((res) => res),
      catchError((error) => {
      
        return throwError(error);
      })
    )
  }

  postBudgetDeptData(data: any): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudgetDept', data).pipe(map((res) => res),
      catchError((error) => {
        return throwError(error);
      })
    )
  }
  postBudgetTableData(data: any): Observable<any> {
    return this.http.post(this.url + '/budget-head/sanctionBudgettable', data).pipe(map((res) => res),
      catchError((error) => {
     
        return throwError(error);
      })
    )
  }

  reject(data: any): Observable<any> {
    return this.http.post(this.url + '/proposal/reject', data).pipe(map((res) => res),
      catchError((error) => {
     
        return throwError(error);
      })
    )
  }

  getpriorityData(): Observable<any> {
    return this.http.get(this.url + '/document/DocumentMapping').pipe(catchError(this.handleError));
  }


  getChannelApproveData(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/proposal/allgetChannelApproveData/' + TRAN_NO).pipe(catchError(this.handleError));
  }

  getBudgetHeadI(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/budget-head/getBudgetHeadI/edit/' + TRAN_NO).pipe(catchError(this.handleError));
  }
  getcheckBudget(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/budget-head/checkedit/' + TRAN_NO).pipe(catchError(this.handleError));
  }
  getcheckBudget1(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/budget-head/checkedit1/' + TRAN_NO).pipe(catchError(this.handleError));
  }

  getBudgetHead(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/budget-head/getBudgetHead/edit/' + TRAN_NO).pipe(catchError(this.handleError));
  }
  getBudget(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/budget-head/getBudget/edit/' + TRAN_NO).pipe(catchError(this.handleError));
  }

  getApprovedLastPriority(TRAN_NO): Observable<any> {
    return this.http.get(this.url + '/proposal/getApprovedLastPriority/' + TRAN_NO).pipe(catchError(this.handleError));
  }

}



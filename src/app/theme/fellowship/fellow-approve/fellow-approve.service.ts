import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class FellowApproveService {

  // Variable for handleError
  [x: string]: any;
  // API 
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/ApplyForFellowship/insert', data).pipe(map((res) => res),
      catchError((error) => {
       
        Swal.fire("info", "Work in progress!!", "info");
        return throwError(error);
      })
    )
  }
  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/ApplyForFellowship/' + id).pipe(catchError(this.handleError));
  }
  //Updation Operation
  updateData(data): Observable<any> {
    return this.http.put(this.url + '/ApplyForFellowship/update', data);
  }
  //Deletion Operation
  deleteData(id: any): Observable<any> {
    return this.http.delete(this.url + '/ApplyForFellowship/delete/' + id).pipe(catchError(this.handleError));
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

  getBudgetHead(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/budget-head/getBudgetHead/edit/' + TRAN_NO).pipe(catchError(this.handleError));
  }
  getBudget(TRAN_NO): Observable<any> {

    return this.http.get(this.url + '/budget-head/getBudget/edit/' + TRAN_NO).pipe(catchError(this.handleError));
  }
}

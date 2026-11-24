import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class FellowFormService {

  // Variable for handleError
  [x: string]: any;
  // API 
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/insert', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
       
        return throwError(error);
      })
    )
  }

  postPaymentData(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/paymentFellow', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
       
        return throwError(error);
      })
    )
  }
  
  resignFellow(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/resignFellow', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
       
        return throwError(error);
      })
    )
  }
  postApproveDept(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/updateDeptFellow', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
       
        return throwError(error);
      })
    )
  }
  postApprovefin(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/updateFianaceFellow', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
     
        return throwError(error);
      })
    )
  }

  getFormData1(id: any): Observable<any> {
    return this.http.get(this.url + '/fellow/edit/' + id).pipe(catchError(this.handleError));
  }

  gettranFellow(id: any): Observable<any> {
    return this.http.get(this.url + '/fellow/gettranFellow/' + id).pipe(catchError(this.handleError));
  }
  getFormDataPayment(id: any): Observable<any> {
    return this.http.get(this.url + '/fellow/editfirstpaymrnt/' + id).pipe(catchError(this.handleError));
  }

  updatechannel(data): Observable<any> {
    return this.http.put(this.url + '/fellow/update', data);
  }

  updateFellowTable(data): Observable<any> {
    return this.http.put(this.url + '/fellow/updateFellowTable', data);
  }

  updateFellowHOD(data): Observable<any> {
    return this.http.put(this.url + '/fellow/updateFellowHOD', data);
  }

  getChannelApproveData(FELLOW_ID): Observable<any> {

    return this.http.get(this.url + '/fellow/allgetChannelApproveData/' + FELLOW_ID).pipe(catchError(this.handleError));
  }

  //Insertion Operation
  approve(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/approveFellowChannel', data).pipe(map((res) => res),
      catchError((error) => {
      
        return throwError(error);
      })
    )
  }

  reject(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/rejectFellowChannel', data).pipe(map((res) => res),
      catchError((error) => {
      
        return throwError(error);
      })
    )
  }
  approveres(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/resfellowUpdate', data).pipe(map((res) => res),
      catchError((error) => {
     
        return throwError(error);
      })
    )
  }
  rejectres(data: any): Observable<any> {
    return this.http.post(this.url + '/fellow/resfellowUpdate', data).pipe(map((res) => res),
      catchError((error) => {
     
        return throwError(error);
      })
    )
  }
  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/ApplyForFellowship/' + id).pipe(catchError(this.handleError));
  }

  getAllownce(): Observable<any> {
    return this.http.get(this.url + '/allowance/allAllowance/').pipe(catchError(this.handleError));
  }
  //Updation Operation
  updateData(data): Observable<any> {
    return this.http.put(this.url + '/fellow/mstFellowUpdate', data);
  }
  //Deletion Operation
  deleteData(id: any): Observable<any> {
    return this.http.delete(this.url + '/ApplyForFellowship/delete/' + id).pipe(catchError(this.handleError));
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
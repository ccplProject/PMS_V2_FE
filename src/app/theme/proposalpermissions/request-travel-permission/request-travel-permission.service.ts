import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class RequestTravelPermissionService {
  // Variable for handleError
  [x: string]: any;
  // API 
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/travel/insert', data).pipe(map((res) => res),
      catchError((error) => {
        // Swal.fire('Please Input Proper Data !');
        // Swal.fire("info","Work in progress!!","info");
        return throwError(error);
      })
    )
  }
  
  // NEW: update the actual travel expenses that already exist (pre-created at final approval)
  updateEstimate(data: any): Observable<any> {
    return this.http.put(this.url + '/travel/updateEstimate', data);
  }

  postData1(data: any): Observable<any> {
    return this.http.post(this.url + '/travel/estTravel', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire('Please Input Proper Data !');
        // Swal.fire("info","Work in progress!!","info");
        return throwError(error);
      })
    )
  }
  // For append data
  checkPending(id: any): Observable<any> {
    return this.http.get(this.url + '/travel/checkPending/' + id).pipe(catchError(this.handleError));
  }
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/travel/edit/' + id).pipe(catchError(this.handleError));
  }
  getFormData1(id: any): Observable<any> {
    return this.http.get(this.url + '/travel/editasactual/' + id).pipe(catchError(this.handleError));
  }
  gettraveldata(id: any): Observable<any> {
    return this.http.get(this.url + '/travel/gettraveldata/' + id).pipe(catchError(this.handleError));
  }
  getTravel(): Observable<any> {
    return this.http.get(this.url + '/travel-modes/allTravelMode').pipe(catchError(this.handleError));
  }
  //Updation Operation
  updateData(data): Observable<any> {
    return this.http.put(this.url + '/travel/update', data);
  }
  updateData1(data): Observable<any> {
    return this.http.put(this.url + '/travel/update/channel', data);
  }

  updateDatatable(data): Observable<any> {
    return this.http.put(this.url + '/travel/update/table', data);
  }

  updateDataHod(data): Observable<any> {
    return this.http.put(this.url + '/travel/update/HOD', data);
  }
  //Deletion Operation
  deleteData(id: any): Observable<any> {
    return this.http.delete(this.url + '/RequestTravelPermission/delete/' + id).pipe(catchError(this.handleError));
  }

  getChannelApproveData(TRAN_NO): Observable<any> {

    return this.http.post(this.url + '/travel/allgetChannelApproveData/', TRAN_NO).pipe(catchError(this.handleError));
  }

  //Insertion Operation
  approve(data: any): Observable<any> {
    return this.http.post(this.url + '/travel/approve', data).pipe(map((res) => res),
      catchError((error) => {
        // Swal.fire('Please Input Proper Data !');
        // Swal.fire("info","Work in progress!!","info");
        return throwError(error);
      })
    )
  }

  reject(data: any): Observable<any> {
    return this.http.post(this.url + '/travel/reject', data).pipe(map((res) => res),
      catchError((error) => {
        // Swal.fire('Please Input Proper Data !');
        // Swal.fire("info","Work in progress!!","info");
        return throwError(error);
      })
    )
  }
}



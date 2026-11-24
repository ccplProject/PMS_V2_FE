import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import {environment} from '../../../../environments/environment'
@Injectable()
export class PrepareYearlyProgressReportService {
  // Variable for handleError
  [x: string]: any;
  // API 
   url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/PrepareYearlyProgressReport/insert', data).pipe(map((res) => res),
    catchError((error) => {
       Swal.fire("Warning!","Server not found(Http failure response)!","error");
      return throwError(error);
    })
    )
  }
  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/PrepareYearlyProgressReport/' + id).pipe(catchError(this.handleError));
  }
  //Updation Operation
  updateData(data): Observable<any> {
    return this.http.put(this.url + '/PrepareYearlyProgressReport/update', data);
  }
  //Deletion Operation
  deleteData(id: any): Observable<any> {
    return this.http.delete(this.url + '/PrepareYearlyProgressReport/delete/' + id).pipe(catchError(this.handleError));
  }
}



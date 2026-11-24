import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class ApprovedProposalService {
  // Variable for handleError
  [x: string]: any;
  // API 
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  //Insertion Operation
  postData(data: any): Observable<any> {
    return this.http.post(this.url + '/approvedProposal/insert', data).pipe(map((res) => res),
      catchError((error) => {
        Swal.fire("info", "Work in progress!!", "info");
        return throwError(error);
      })
    )
  }
  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/approvedProposal/' + id).pipe(catchError(this.handleError));
  }

  getFormExcel(): Observable<any> {
    return this.http.get(this.url + '/proposal/excel').pipe(catchError(this.handleError));
  }
  //Updation Operation
  updateData(data): Observable<any> {
    return this.http.put(this.url + '/approvedProposal/update', data);
  }
  //Deletion Operation
  deleteData(id: any): Observable<any> {
    return this.http.delete(this.url + '/approvedProposal/delete/' + id).pipe(catchError(this.handleError));
  }
}



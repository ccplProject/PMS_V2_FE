import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import {environment}  from '../../../../environments/environment'
@Injectable()
export class ApprovedTravelPermissionService {
    // Variable for handleError
    [x: string]: any;
    // API 
    url = environment.base_url;

    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/ApprovedTravelPermission/insert', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data!');
                Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    // For append data
    getFormData(id: any): Observable<any> {
        return this.http.get(this.url + '/travel/editasactual/' + id).pipe(catchError(this.handleError));
    }
    //Updation Operation
    updateData(data): Observable<any> {
        return this.http.put(this.url + '/ApprovedTravelPermission/update', data);
    }
    //Deletion Operation
    deleteData(id: any): Observable<any> {
        return this.http.delete(this.url + '/ApprovedTravelPermission/delete/' + id).pipe(catchError(this.handleError));
    }  

    
  //Insertion Operation
  approveFinance(data: any): Observable<any> {
    return this.http.post(this.url + '/travel/approveFinance', data).pipe(map((res) => res),
      catchError((error) => {
        // Swal.fire('Please Input Proper Data !');
        // Swal.fire("info","Work in progress!!","info");
        return throwError(error);
      })
    )
  }

  approveHod(data: any): Observable<any> {
    return this.http.post(this.url + '/travel/approveHod', data).pipe(map((res) => res),
      catchError((error) => {
        // Swal.fire('Please Input Proper Data !');
        // Swal.fire("info","Work in progress!!","info");
        return throwError(error);
      })
    )
  }

  rejectFinance(data: any): Observable<any> {
    return this.http.post(this.url + '/travel/rejectFinance', data).pipe(map((res) => res),
      catchError((error) => {
        // Swal.fire('Please Input Proper Data !');
        // Swal.fire("info","Work in progress!!","info");
        return throwError(error);
      })
    )
  }

  getasactualtravelAttach(): Observable<any> {
    return this.http.get(this.url + '/travel/getasactualtravelAttach').pipe(catchError(this.handleError));
  }
}


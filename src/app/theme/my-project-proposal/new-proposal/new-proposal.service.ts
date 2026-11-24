import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import {environment}  from '../../../../environments/environment'
@Injectable()
export class NewProposalService {
    // Variable for handleError
    [x: string]: any;
    // API 
    url = environment.base_url;

    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/proposal/insertProposal', data).pipe(map((res) => res),
            catchError((error) => {
    console.log('ERROR =>', error);
    console.log('ERROR BODY =>', error.error);

    Swal.fire(
      'Error',
      error?.error?.message || JSON.stringify(error.error),
      'error'
    );

    return throwError(error);
}))
    }

    // For append data
    getFormData(TRAN_NO: any): Observable<any> {
        return this.http.get(this.url + '/proposal/edit/' + TRAN_NO).pipe(catchError(this.handleError));
    }

    getData(): Observable<any> {
        return this.http.get(this.url + '/item-head/allItemHead').pipe(catchError(this.handleError));
    }

    getMODEData(): Observable<any> {
        return this.http.get(this.url + '/purchase-modes/allPurchaseModes').pipe(catchError(this.handleError));
    }

    getDatasubitem(code:any): Observable<any> {
        return this.http.get(this.url + '/item-sub-head/allItemSubHead/'+code).pipe(catchError(this.handleError));
    }
    //Updation Operation
    updateData(data): Observable<any> {
        return this.http.put(this.url + '/proposal/update', data);
    }
    //Deletion Operation
    deleteData(id: any): Observable<any> {
        return this.http.delete(this.url + '/NewProposal/delete/' + id).pipe(catchError(this.handleError));
    }  
    
}


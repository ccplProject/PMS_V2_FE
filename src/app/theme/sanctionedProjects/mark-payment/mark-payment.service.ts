import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class MarkPaymentService {
    // Variable for handleError
    [x: string]: any;
    // API 
    url = environment.base_url;

    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/payment/insert', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data!');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    // For append data
    getFormData(id: any): Observable<any> {
        return this.http.get(this.url + '/MarkPayment/' + id).pipe(catchError(this.handleError));
    }
    //Updation Operation
    updateData(data): Observable<any> {
        return this.http.put(this.url + '/MarkPayment/update', data);
    }
    //Deletion Operation
    deleteData(id: any): Observable<any> {
        return this.http.delete(this.url + '/MarkPayment/delete/' + id).pipe(catchError(this.handleError));
    }
    
    getpayment(TRAN_NO): Observable<any> {
        return this.http.get(this.url + '/payment/getPayment/edit/' + TRAN_NO).pipe(catchError(this.handleError));
    }
}


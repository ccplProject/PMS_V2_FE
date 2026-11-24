import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class OpenBudgetHeadService {
    // Variable for handleError
    [x: string]: any;
    // API 
    url = environment.base_url;

    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/budget-head/insertBudget', data).pipe(map((res) => res),
            catchError((error) => {
                Swal.fire('Please Input Proper Data!');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    postData2(data: any): Observable<any> {
        return this.http.post(this.url + '/budget-head/insertReceipt', data).pipe(map((res) => res),
            catchError((error) => {
                Swal.fire('Please Input Proper Data!');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    postData1(data: any): Observable<any> {
        return this.http.post(this.url + '/budget-head/insertBankBranch', data).pipe(map((res) => res),
            catchError((error) => {
                Swal.fire('Please Input Proper Data!');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    // For append data
    getFormData(id: any): Observable<any> {
        return this.http.get(this.url + '/budget-head/edit/' + id).pipe(catchError(this.handleError));
    }
    //Updation Operation
    updateData(data): Observable<any> {
        return this.http.put(this.url + '/OpenBudgetHead/update', data);
    }
    //Deletion Operation
    deleteData(id: any): Observable<any> {
        return this.http.delete(this.url + '/OpenBudgetHead/delete/' + id).pipe(catchError(this.handleError));
    }
}


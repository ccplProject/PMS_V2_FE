import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class RequestForItemPermissionService {
    // Variable for handleError
    [x: string]: any;
    // API 
    url = environment.base_url;
    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/insert', data).pipe(map((res) => res),
            catchError((error) => {
                Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    // For append data
    getFormData(id: any): Observable<any> {
        return this.http.get(this.url + '/item-purchase/item' + id).pipe(catchError(this.handleError));
    }
    getItemdata(id: any): Observable<any> {
        //
        return this.http.get(this.url + '/item-purchase/getItemdata/' + id).pipe(catchError(this.handleError));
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
    //Deletion Operation
    deleteData(id: any): Observable<any> {
        return this.http.delete(this.url + '/RequestTravelPermission/delete/' + id).pipe(catchError(this.handleError));
    }

    getChannelApproveData(TRAN_NO): Observable<any> {

        return this.http.get(this.url + '/travel/allgetChannelApproveData/' + TRAN_NO).pipe(catchError(this.handleError));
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



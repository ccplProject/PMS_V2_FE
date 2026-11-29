import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment'
@Injectable()
export class ItemPurchasePermissionService {
    // Variable for handleError
    [x: string]: any;
    // API 
    url = environment.base_url;

    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/insert', data).pipe(map((res) => res),
            catchError((error) => {
                return throwError(error);
            })
        )
    }
    postUpdateData(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/update', data).pipe(map((res) => res),
            catchError((error) => {
                return throwError(error);
            })
        )
    }
    asActualpostData(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/actualItemPurchase', data).pipe(map((res) => res),
            catchError((error) => {
                return throwError(error);
            })
        )
    }


    //Insertion Operation
    approveFinance(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/approveFinance', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    approveASHOD(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/approveASHOD', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }

    rejectFinance(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/rejectFinance', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }

    getItemdata(id: any): Observable<any> {
        return this.http.get(this.url + '/item-purchase/getItemdata/' + id).pipe(catchError(this.handleError));
    }
    // For append data
    getFormData(id: any): Observable<any> {
        return this.http.get(this.url + '/ItemPurchasePermission/' + id).pipe(catchError(this.handleError));
    }
    //Updation Operation
    updateData(data): Observable<any> {
        return this.http.put(this.url + '/ItemPurchasePermission/update', data);
    }
    //Deletion Operation
    deleteData(id: any): Observable<any> {
        return this.http.delete(this.url + '/ItemPurchasePermission/delete/' + id).pipe(catchError(this.handleError));
    }
    getChannelApproveData(TRAN_NO): Observable<any> {

        return this.http.get(this.url + '/item-purchase/allgetChannelApproveData/' + TRAN_NO).pipe(catchError(this.handleError));
    }

    gettraveldata(id: any): Observable<any> {
        return this.http.get(this.url + '/item-purchase/gettraveldata/' + id).pipe(catchError(this.handleError));
    }

    //Insertion Operation
    approve(data: any): Observable<any> {
        return this.http.put(this.url + '/item-purchase/techItemupdate', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    approveHod(data: any): Observable<any> {
        return this.http.put(this.url + '/item-purchase/hodItemupdate', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }

    reject(data: any): Observable<any> {
        return this.http.put(this.url + '/item-purchase/techItemupdate', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }

    updateItem(data): Observable<any> {
        return this.http.put(this.url + '/item-purchase/updateItem', data);
    }

    approve2(data: any): Observable<any> {
        //
        return this.http.post(this.url + '/item-purchase/ChannelItem', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    reject2(data: any): Observable<any> {
        //
        return this.http.post(this.url + '/item-purchase/ChannelItem1', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }
    reject1(data: any): Observable<any> {
        return this.http.post(this.url + '/item-purchase/ChannelItem1', data).pipe(map((res) => res),
            catchError((error) => {
                // Swal.fire('Please Input Proper Data !');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }

    getFormData1(id: any): Observable<any> {
        return this.http.get(this.url + '/item-purchase/edit/' + id).pipe(catchError(this.handleError));
    }
    getFormData2(id: any): Observable<any> {
        return this.http.get(this.url + '/item-purchase/editasactual/' + id).pipe(catchError(this.handleError));
    }

    getasactualitemAttach(): Observable<any> {
        return this.http.get(this.url + '/item-purchase/getasactualitempurchaseAttach').pipe(catchError(this.handleError));
    }

    getsanitemHead(data): Observable<any> {
        return this.http.post(this.url + '/sanction-approval/getItemHead', data);
    }

    
}


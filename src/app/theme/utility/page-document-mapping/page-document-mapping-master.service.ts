import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../../environments/environment';
@Injectable({
    providedIn: 'root'
})
export class PageDocMappingService {
    // Variable for handleError
    [x: string]: any;
    url = environment.base_url;
    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/page-mapping/insert', data).pipe(map((res) => res),
            catchError((error) => {
                Swal.fire('Please Input Proper Data!');
                // Swal.fire("info","Work in progress!!","info");
                return throwError(error);
            })
        )
    }

    // For append data
    getFormData(CODE: any): Observable<any> {
        return this.http.get(this.url + '/page-mapping/' + CODE).pipe(catchError(this.handleError));
    }

    // For append data
    getAllData(): Observable<any> {
        return this.http.get(this.url + '/page-mapping/getData/').pipe(catchError(this.handleError));
    }

    //Updation Operation
    updateData(data): Observable<any> {
        return this.http.put(this.url + '/page-mapping/update', data);
    }
}

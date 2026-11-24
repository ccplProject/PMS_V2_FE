import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { environment } from '../../../environments/environment'
@Injectable()
export class AddUSerService {
   
    [x: string]: any;
 
    url = environment.base_url;

    constructor(private http: HttpClient) { }

    //Insertion Operation
    postData(data: any): Observable<any> {
        return this.http.post(this.url + '/roledata/insert', data).pipe(map((res) => res),
            catchError((error) => {
               
                Swal.fire('Username Already Exists!');
                return throwError(error);
            })
        )
    }
}


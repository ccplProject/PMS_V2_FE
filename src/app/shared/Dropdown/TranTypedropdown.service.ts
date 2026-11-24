import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class TranTypeDropdownService {
    trantypeObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getTranTypeList() {
        this.trantypeObject = [];
        // OLD: return this.http.get<any>(this.url + '/tran-type-master/allTranType')
        return cachedGet<any>(this.http, this.url + '/tran-type-master/allTranType')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.TRAN_TYPE, value: element.CODE };
                    this.trantypeObject.push(obj)
                });
                return this.trantypeObject;
            }));
    }
 

}
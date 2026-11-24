import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class allowanceDropdownService {
    allowanceObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getallowanceList() {
        this.allowanceObject = [];
        // OLD: return this.http.get<any>(this.url + '/allowance/allAllowance')
        return cachedGet<any>(this.http, this.url + '/allowance/allAllowance')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.allowanceObject.push(obj)
                });
                return this.allowanceObject;
            }));
    }
 

}
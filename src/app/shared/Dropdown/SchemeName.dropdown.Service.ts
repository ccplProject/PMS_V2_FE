import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class SchemeDropdownService {
    schemeObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getschemeList() {
        this.schemeObject = [];
        // OLD: return this.http.get<any>(this.url + '/scheme/allScheme')
        return cachedGet<any>(this.http, this.url + '/scheme/allScheme')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.schemeObject.push(obj)
                });
                return this.schemeObject;
            }));
    }
 

}
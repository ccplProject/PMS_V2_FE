import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class SelectHeadDropdownService {
    selectHeadObject = new Array();
    url = environment.base_url;

    constructor(private http: HttpClient) { }
    public getselectHeadList() {
        this.selectHeadObject = [];
        // OLD: return this.http.get<any>(this.url + '/item-head/allItemHead')
        return cachedGet<any>(this.http, this.url + '/item-head/allItemHead')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.selectHeadObject.push(obj)
                });
                return this.selectHeadObject;
            }));
    }
    public getselectHeadListObj() {
        this.selectHeadObject = [];
        // OLD: return this.http.get<any>(this.url + '/item-head/allItemHead')
        return cachedGet<any>(this.http, this.url + '/item-head/allItemHead')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = element
                    this.selectHeadObject.push(obj)
                });
                return this.selectHeadObject;
            }));
    }


}
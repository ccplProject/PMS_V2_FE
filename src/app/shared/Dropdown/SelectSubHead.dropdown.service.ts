import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class SelectSubHeadDropdownService {
    selectSubHeadObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getselectSubHeadList(code) {
        this.selectSubHeadObject = [];
        // OLD: return this.http.get<any>(this.url + '/item-sub-head/allItemSubHead/' +code)
        return cachedGet<any>(this.http, this.url + '/item-sub-head/allItemSubHead/' +code)
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.selectSubHeadObject.push(obj)
                });
                return this.selectSubHeadObject;
            }));
    }
 

}
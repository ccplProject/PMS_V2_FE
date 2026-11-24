import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class DurationDropdownService {
    durationObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getdurationList() {
        this.durationObject = [];
        // OLD: return this.http.get<any>(this.url + '/funding-agency')
        return cachedGet<any>(this.http, this.url + '/funding-agency')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.durationObject.push(obj)
                });
                return this.durationObject;
            }));
    }
     
 
 

}



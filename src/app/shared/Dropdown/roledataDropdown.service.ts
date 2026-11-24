import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
@Injectable()
export class RoledataDropdown {
    lockerSObject = new Array();
    url = environment.base_url;
    constructor(private http: HttpClient) { }
    public getRoleList() {
        this.lockerSObject = []
        // OLD: return this.http.get<any>(this.url + '/user-defination/roles')
        return cachedGet<any>(this.http, this.url + '/user-defination/roles')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.id };
                    this.lockerSObject.push(obj)
                });
                return this.lockerSObject;
            }));
    }
}

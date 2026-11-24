import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class DepartmentDropdownService {
    departmentObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getdepartmentList() {
        this.departmentObject = [];
        // OLD: return this.http.get<any>(this.url + '/department/allDepartment')
        return cachedGet<any>(this.http, this.url + '/department/allDepartment')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.departmentObject.push(obj)
                });
                return this.departmentObject;
            }));
    }


}
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class EmployeeDropdownService {
    employeeObject = new Array();
    url = environment.base_url;

    constructor(private http: HttpClient) { }
    public getProjectInchargeList() {
        this.employeeObject = [];
        // OLD: return this.http.get<any>(this.url + '/user-defination/allEmployee')
        return cachedGet<any>(this.http, this.url + '/user-defination/allEmployee')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.EMP_CODE };
                    this.employeeObject.push(obj)
                });
                return this.employeeObject;
            }));
    }

    public getProjectInchargeList1() {
        this.employeeObject = [];
        // OLD: return this.http.get<any>(this.url + '/user-defination/projectIncharge')
        return cachedGet<any>(this.http, this.url + '/user-defination/projectIncharge')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.UserId, value: element.id, name: element.EmpRoleID };
                    this.employeeObject.push(obj)
                });
                return this.employeeObject;
            }));
    }


}
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class EmployeeRoleDropdownService {
    employeeRoleObject = new Array();
    employeeRoleObject1 = new Array();
    employeeRoleObject2 = new Array();
    url = environment.base_url;

    constructor(private http: HttpClient) { }
    public getEmployeeRoleList() {
        // OLD: return this.http.get<any>(this.url + '/role-master/allRole')
        return cachedGet<any>(this.http, this.url + '/role-master/allRole')
            .pipe(map(ele => {
                // Return a fresh local array per emission so concurrent subscribers do not append duplicates.
                const list = [];
                (ele || []).forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    list.push(obj);
                });
                this.employeeRoleObject = list;
                return list;
            }));
    }

    public getEmployeeSubRoleList(code) {
        // OLD: return this.http.get<any>(this.url + '/role-master/subRole/' + code)
        return cachedGet<any>(this.http, this.url + '/role-master/subRole/' + code)
            .pipe(map(ele => {
                const list = [];
                (ele || []).forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    list.push(obj);
                });
                this.employeeRoleObject2 = list;
                return list;
            }));
    }


    public getEmployeeAccessRoleList() {
        // OLD: return this.http.get<any>(this.url + '/role-master/allAccessRole')
        return cachedGet<any>(this.http, this.url + '/role-master/allAccessRole')
            .pipe(map(ele => {
                const list = [];
                (ele || []).forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE, name: element.APPROV_ACCESS };
                    list.push(obj);
                });
                this.employeeRoleObject = list;
                return list;
            }));
    }

    public getEmployeeAccessTableRoleList() {
        // OLD: return this.http.get<any>(this.url + '/user-defination/allTableRole')
        return cachedGet<any>(this.http, this.url + '/user-defination/allTableRole')
            .pipe(map(ele => {
                const list = [];
                (ele || []).forEach(element => {
                    let obj = { label: element.employeeid.NAME, value: element.employeeid.EMP_CODE };
                    list.push(obj);
                });
                this.employeeRoleObject1 = list;
                return list;
            }));
    }


}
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
        this.employeeRoleObject = [];
        // OLD: return this.http.get<any>(this.url + '/role-master/allRole')
        return cachedGet<any>(this.http, this.url + '/role-master/allRole')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.employeeRoleObject.push(obj)
                });
                return this.employeeRoleObject;
            }));
    }

    public getEmployeeSubRoleList(code) {
        this.employeeRoleObject2 = [];
        // OLD: return this.http.get<any>(this.url + '/role-master/subRole/' + code)
        return cachedGet<any>(this.http, this.url + '/role-master/subRole/' + code)
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.employeeRoleObject2.push(obj)
                });
                return this.employeeRoleObject2;
            }));
    }


    public getEmployeeAccessRoleList() {
        this.employeeRoleObject = [];
        // OLD: return this.http.get<any>(this.url + '/role-master/allAccessRole')
        return cachedGet<any>(this.http, this.url + '/role-master/allAccessRole')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE, name: element.APPROV_ACCESS };
                    this.employeeRoleObject.push(obj)
                });
                return this.employeeRoleObject;
            }));
    }

    public getEmployeeAccessTableRoleList() {
        this.employeeRoleObject1 = [];
        // OLD: return this.http.get<any>(this.url + '/user-defination/allTableRole')
        return cachedGet<any>(this.http, this.url + '/user-defination/allTableRole')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.employeeid.NAME, value: element.employeeid.EMP_CODE };
                    this.employeeRoleObject1.push(obj)
                });

                return this.employeeRoleObject1;
            }));
    }


}
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class DocumentDropdownService {
    allocateProjectInchargeObject = new Array();
    documentObject = new Array();
    url = environment.base_url;

    constructor(private http: HttpClient) { }
    public getDocumentList() {
        this.allocateProjectInchargeObject = [];
        // OLD: return this.http.get<any>(this.url + '/page-mapping/getData/')
        return cachedGet<any>(this.http, this.url + '/page-mapping/getData/')
            .pipe(map(ele => {
                console
                ele.forEach(element => {
                    let docName = element.document && element.document.NAME ? element.document.NAME.trim() : '';
                    let obj = { label: docName, value: element.document.CODE, name: element.TRAN_TYPE };
                    this.allocateProjectInchargeObject.push(obj)
                });
                return this.allocateProjectInchargeObject;
            }));
    }

    public getDocList() {
        this.documentObject = [];
        // OLD: return this.http.get<any>(this.url + '/document/allDocument')
        return cachedGet<any>(this.http, this.url + '/document/allDocument')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.documentObject.push(obj)
                });
                return this.documentObject;
            }));
    }


}
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class ModeOfPurchaseDropdownService {
    modeOfPurchaseObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getmodeOfPurchaseList() {
        this.modeOfPurchaseObject = [];
        // OLD: return this.http.get<any>(this.url + '/purchase-modes/allPurchaseModes')
        return cachedGet<any>(this.http, this.url + '/purchase-modes/allPurchaseModes')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.modeOfPurchaseObject.push(obj)
                });
                return this.modeOfPurchaseObject;
            }));
    }
 

}
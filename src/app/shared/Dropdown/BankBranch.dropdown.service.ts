import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
import { of } from 'rxjs';
@Injectable()
export class BankBranchDropdownService {
    BankBranchObject = new Array();
    url = environment.base_url;

    constructor(private http: HttpClient) { }
    public getBankBranchList(code) {
        this.BankBranchObject = [];
        // OLD: return this.http.get<any>('https://paysuk.unishivaji.ac.in:8009/registration/branchlist/' +code)
        return cachedGet<any>(this.http, 'https://paysuk.unishivaji.ac.in:8009/registration/branchlist/' +code)
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.SUBGL_NAME + ' - ' + element.BANK_ACNO , value: element.SUB_GLACNO };
                    this.BankBranchObject.push(obj)
                });
                return this.BankBranchObject;
            }));

    }

    // public getBankBranchList() {
    //     // Static data (you can customize this)
    //     const staticBankList = [
    //         { NAME: '0010000106083', CODE: '1' },
    //         { NAME: '0010000106081', CODE: '2' },
    //         { NAME: '0010000106082', CODE: '3' },
    //         { NAME: '0010000106084', CODE: '4' },
    //     ];

    //     // Convert to the same format your app expects
    //     const bankDetailsObject = staticBankList.map(element => ({
    //         label: element.NAME,
    //         value: element.CODE,
    //     }));

    //     // Return as observable (so other code still works)
    //     return of(bankDetailsObject);
    // }
}
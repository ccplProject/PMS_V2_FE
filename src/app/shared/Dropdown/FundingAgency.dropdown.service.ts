import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class FundingAgencyDropdownService {
    fundingAgencyObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getfundingAgencyList() {
        this.fundingAgencyObject = [];
        // OLD: return this.http.get<any>(this.url + '/funding-agency/allFundingAgency')
        return cachedGet<any>(this.http, this.url + '/funding-agency/allFundingAgency')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.fundingAgencyObject.push(obj)
                });
                return this.fundingAgencyObject;
            }));
    }
 

}
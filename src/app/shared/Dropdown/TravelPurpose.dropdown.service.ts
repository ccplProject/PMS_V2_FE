import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
@Injectable()
export class TravelPurposeDropdownService {
    TravelPurposeObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
    public getTravelPurposeList() {
        this.TravelPurposeObject = [];
        // OLD: return this.http.get<any>(this.url + '/funding-agency/allTravelPurpose')
        return cachedGet<any>(this.http, this.url + '/funding-agency/allTravelPurpose')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.NAME, value: element.CODE };
                    this.TravelPurposeObject.push(obj)
                });
                return this.TravelPurposeObject;
            }));
    }
 

}
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
@Injectable()
export class AllocateProjectInchargeDropdownService {
    allocateProjectInchargeObject = new Array();
    url = environment.base_url; 

    constructor(private http: HttpClient) { }
  

}
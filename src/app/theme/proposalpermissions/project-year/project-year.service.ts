import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable()
export class ProjectYearService {
  url = environment.base_url;
  constructor(private http: HttpClient) { }

  /** Projects of the logged-in PI */
  myProjects(): Observable<any> {
    return this.http.get(this.url + '/project-year/my');
  }

  /** Blockers, carry-forward per head and cash position for a project */
  preview(tranNo: number): Observable<any> {
    return this.http.get(this.url + '/project-year/preview/' + tranNo);
  }

  /** Closes year 1 (irreversible) */
  close(tranNo: number): Observable<any> {
    return this.http.post(this.url + '/project-year/close', { TRAN_NO: tranNo });
  }
}

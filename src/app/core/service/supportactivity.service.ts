import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment.development';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})

export class SupportactivityService {
  public baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

    download(id: number): Observable<any> {
      return this.http.get(`${this.baseUrl}/api/supports/doawload/${id}`,    {
        responseType: 'blob',
        observe: 'response'
      }) 
  }
}

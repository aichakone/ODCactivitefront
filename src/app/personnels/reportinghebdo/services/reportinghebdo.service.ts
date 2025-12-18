import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WeeklyRow {
  formation: string;
  programme: string;
  lieu: string;
  salle: string;
  objectifFormation: string;
  debut: string;
  fin: string;
  duree: number;
  cible: string;
  objectifParticipants: number;
  candidaturesRecues: number;
  candidaturesFemmes: number;
  inscritsApresTri: number;
  participants: number;
  femmesParticipantes: number;
  trancheAge: string;
}

export interface WeeklyReport {
  details: WeeklyRow[];
  totalActivites: number;
  totalCandidatures: number;
  totalParticipants: number;
  totalFemmes: number;
}

@Injectable({
  providedIn: 'root'
})
export class ReportinghebdoService {

  private apiUrl = 'http://localhost:8089/api/reporting/hebdomadaire';

  constructor(private http: HttpClient) { }

  getWeeklyReport(start: string, end: string): Observable<WeeklyReport> {
    const params = new HttpParams().set('start', start).set('end', end);
    return this.http.get<WeeklyReport>(this.apiUrl, { params, withCredentials: true });
  }
}

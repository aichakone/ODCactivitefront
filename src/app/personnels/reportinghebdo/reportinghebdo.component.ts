import { Component } from '@angular/core';

@Component({
  selector: 'app-reportinghebdo',
  templateUrl: './reportinghebdo.component.html',
})
export class ReportinghebdoComponent {
  startDate: string = '';
  endDate: string = '';
  showTable: boolean = false;

  // Les activités statiques
  private REPORT_MOCK = [
    {
      formation: 'Angular avancé',
      programme: 'Développement Web',
      lieu: 'Salle 101',
      salle: 'A1',
      objectifFormation: 'Maîtriser Angular',
      debut: '2025-12-15',
      fin: '2025-12-16',
      duree: '2 jours',
      participants: 20,
      femmesParticipantes: 8,
      trancheAge: '20-30'
    },
    {
      formation: 'Spring Boot',
      programme: 'Backend Java',
      lieu: 'Salle 102',
      salle: 'B2',
      objectifFormation: 'Créer des API REST',
      debut: '2025-12-17',
      fin: '2025-12-19',
      duree: '3 jours',
      participants: 15,
      femmesParticipantes: 5,
      trancheAge: '22-35'
    }
  ];

  selectedReport: any[] = [];

  loadReport() {
    if (!this.startDate || !this.endDate) {
      alert('Veuillez sélectionner une date de début et de fin');
      return;
    }

    const start = new Date(this.startDate);
    const end = new Date(this.endDate);

    // Filtrer les activités selon les dates
    this.selectedReport = this.REPORT_MOCK.filter(row => {
      const debut = new Date(row.debut);
      const fin = new Date(row.fin);
      return debut >= start && fin <= end;
    });

    this.showTable = true;
  }
}

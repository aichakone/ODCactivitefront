import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reportinghebdo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reportinghebdo.component.html',
  styleUrls: ['./reportinghebdo.component.scss']
})
export class ReportinghebdoComponent {

  startDate = '';
  endDate = '';

  showCurrentWeek = false;
  showPreviousWeek = false;

  // ACTIVITÉS SEMAINE COURANTE (statique)
  REPORT_CURRENT_WEEK = [
    {
      formation: 'IOT2',
       Description: 'Développement mobile',
      lieu: 'ODC',
      salle: 'ODK',
      objectifFormation: 'Developper une application mobile ',
      debut: '2025-12-22',
      fin: '2025-12-23',
      duree: '2 jours',
      cible: 'Etudiant-Pro',
      participants: 35,
      femmesParticipantes: 8,
      trancheAge: '22-30'
    },
    
  ];

  // ACTIVITÉS SEMAINE PRÉCÉDENTE (statique)
  REPORT_PREVIOUS_WEEK = [
    {
      formation: 'Canva',
       Description: 'Design',
      lieu: 'ODC',
      salle: 'Multimédia',
      objectifFormation: 'Bases de Canva',
      debut: '2025-12-15',
      fin: '2025-12-16',
      duree: '2 jours',
      cible: 'Etudiant',
      participants: 30,
      femmesParticipantes: 10,
      trancheAge: '20-28'
    },

    {
      formation: 'API REST',
       Description: 'Développement Web',
      lieu: 'ODC',
      salle: 'Supercodeur',
      objectifFormation: 'Maîtriser API',
      debut: '2025-12-15',
      fin: '2025-12-17',
      duree: '3 jours',
      cible: 'Etudiant-Pro',
      participants: 35,
      femmesParticipantes: 8,
      trancheAge: '22-30'
    },
    {
      formation: 'Flutter',
      Description: 'Dev mobile',
      lieu: 'ODC',
      salle: 'ODK',
      objectifFormation: 'Créer des apps mobiles',
      debut: '2025-12-16',
      fin: '2025-12-18',
      duree: '3 jours',
      cible: 'Etudiant-Pro',
      participants: 15,
      femmesParticipantes: 5,
      trancheAge: '22-35'
    },

    {
      formation: 'IOT',
      Description: 'Dev app mobile et IOT',
      lieu: 'ODC',
      salle: 'FabLab',
      objectifFormation: 'Developper des applications mobile ',
      debut: '2025-12-17',
      fin: '2025-12-18',
      duree: '2 jours',
      cible: 'Etudiant',
      participants: 30,
      femmesParticipantes: 10,
      trancheAge: '20-28'
    }

    
  ];

  selectedReport: any[] = [];

  loadCurrentWeek() {
    this.selectedReport = this.REPORT_CURRENT_WEEK;
    this.showCurrentWeek = true;
    this.showPreviousWeek = false;
  }

  loadPreviousWeek() {
    this.selectedReport = this.REPORT_PREVIOUS_WEEK;
    this.showPreviousWeek = true;
    this.showCurrentWeek = false;
  }

  downloadCSV() {
    if (this.selectedReport.length === 0) return;

    const headers = Object.keys(this.selectedReport[0]).join(',');
    const rows = this.selectedReport.map(row =>
      Object.values(row).map(v => `"${v}"`).join(',')
    );

    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'reporting_hebdomadaire.csv';
    a.click();
    URL.revokeObjectURL(url);
  }
}

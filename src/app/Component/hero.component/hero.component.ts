import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  skills = [
    // Data Analysis
    'Data Cleaning', 'Data Modeling', 'Data Validation', 'Visualizations',

    // Excel
    'Excel', 'Pivot Tables', 'Power Query', 'Power Pivot',

    // Power BI
    'Power BI', 'DAX', 'Dashboards', 'Reports',

    // Database
    'SQL', 'Schema Design', 'Query Optimization',

    // Backend
    'C#', 'LINQ',

    // Tools
    'Git', 'GitHub', 'Visual Studio', 'VSCode'
  ];
}
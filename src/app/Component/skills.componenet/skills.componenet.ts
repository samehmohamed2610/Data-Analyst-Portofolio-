import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.componenet.html',
  styleUrls: ['./skills.componenet.css']
})
export class SkillsComponent {
  skillCategories = [
    {
      name: 'Data Analysis',
      description: 'Turning raw data into actionable insights',
      icon: '📊',
      skills: [
        { name: 'Data Cleaning', level: 90 },
        { name: 'Data Modeling', level: 95 },
        { name: 'Data Validation', level: 88 },
        { name: 'Data Visualization', level: 90 }
      ]
    },
    {
      name: 'Excel & Power BI',
      description: 'Advanced reporting and dashboards',
      icon: '📈',
      skills: [
        { name: 'Power BI', level: 95 },
        { name: 'DAX', level: 90 },
        { name: 'Power Query', level: 90 },
        { name: 'Excel (Advanced)', level: 90 }
      ]
    },
    {
      name: 'Database & Backend',
      description: 'Data storage and server-side logic',
      icon: '🗄️',
      skills: [
        { name: 'SQL', level: 85 },
        { name: 'Schema Design', level: 80 },
        { name: 'C#', level: 85 },
      ]
    }
  ];

  tools = [
    { name: 'Power BI Desktop', icon: '📊' },
    { name: 'Excel', icon: '📗' },
    { name: 'SQL Server', icon: '🗄️' },
    { name: 'GitHub', icon: '🐙' },
    { name: 'VS Code', icon: '💻' },
    { name: 'Visual Studio', icon: '💻' }
  ];
}
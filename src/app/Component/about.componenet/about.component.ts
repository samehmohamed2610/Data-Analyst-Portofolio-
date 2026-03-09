import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponenet {
  personalInfo = {
    name: 'Sameh Elaraby',
    introduction: `I'm a motivated and detail-oriented Data Analyst with hands-on experience in building scalable data solutions and managing complex databases. 
                  I specialize in transforming raw datasets into actionable insights through advanced data modeling, validation, and interactive Power BI dashboards.`,
    additionalInfo: `I'm passionate about solving real-world business problems through clean data architecture and innovative analytical solutions. 
                    I hold a Bachelor's degree in Information Systems from Helwan University and have completed certifications in both ASP.NET development and Data Analysis.`,
    profileImage: 'assets/profile2.jpeg'
  };

  stats = [
    { number: '3+', label: 'Projects Completed' },
    { number: '1+', label: 'Years Experience' },
    { number: 'A+', label: 'Graduation Project' },
    { number: '10+', label: 'Technologies' }
  ];

  experiences = [
    {
      position: 'Data Analysis Certification',
      period: 'Sep. 2025 – Jan. 2026',
      description: 'Developed end-to-end data solutions using Excel and Power BI, covering the full lifecycle from data collection and cleaning to advanced modeling and interactive dashboards.'
    },
    {
      position: 'ASP.Net Diploma – Route Academy',
      period: 'Nov. 2024 – May. 2025',
      description: 'Developed scalable ASP.NET Core Web APIs and MVC applications using C#, Entity Framework, LINQ, and design patterns. Built an e-commerce project demonstrating expertise in data management.'
    },
    {
      position: 'Bachelor of Information Systems',
      period: 'Oct. 2020 – Jun. 2024',
      description: 'Graduated from Faculty of Computers and Artificial Intelligence, Helwan University with a Good GPA and an A+ on the graduation project.'
    }
  ];

  coreSkills = [
    'Power BI', 'DAX', 'Power Query', 'Excel',
    'SQL', 'Schema Design', 'C#', 'ASP.NET Core',
    'Entity Framework', 'LINQ', 'Git', 'GitHub'
  ];

  PhilosophyValues = [
    {
      icon: '📊',
      title: 'Data-Driven',
      description: 'Every insight I deliver is backed by clean, validated data and rigorous analytical processes.'
    },
    {
      icon: '🎯',
      title: 'Problem Solver',
      description: 'I focus on understanding real business problems and crafting data solutions that drive strategic decisions.'
    },
    {
      icon: '🚀',
      title: 'Continuous Learner',
      description: 'I stay current with the latest tools and techniques to deliver the most effective analytical solutions.'
    }
  ];

  downloadResume(): void {
    const resumeUrl = '/assets/sameh-elaraby-cv.pdf';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.setAttribute('download', 'sameh-elaraby-cv.pdf');
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
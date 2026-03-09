import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/samehelarby/',
      icon: '<i class="ri-linkedin-fill"></i>'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/samehmohamed2610',
      icon: '<i class="ri-github-fill"></i>'
    }
  ];

  quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  contactInfo = [
    { icon: '📧', value: 'samehmoh432@gmail.com' },
    { icon: '📱', value: '+20 1094140048' },
    { icon: '📍', value: 'Cairo, Egypt' }
  ];
}
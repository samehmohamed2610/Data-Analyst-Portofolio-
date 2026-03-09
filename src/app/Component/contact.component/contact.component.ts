import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      subtitle: 'Send me an email',
      value: 'samehmoh432@gmail.com',
      link: 'mailto:samehmoh432@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      subtitle: 'Give me a call',
      value: '+20 1094140048',
      link: 'tel:+201094140048'
    },
    {
      icon: '📍',
      title: 'Location',
      subtitle: 'Cairo, Egypt',
      value: 'Cairo, Egypt',
      link: '#'
    }
  ];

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
}
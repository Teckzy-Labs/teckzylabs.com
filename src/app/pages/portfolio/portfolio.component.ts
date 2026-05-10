import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="section">
      <div class="container">
        <h1 class="display-4 mb-50 text-center">Our Portfolio</h1>
        
        <div class="row">
          <div class="col-lg-4 col-md-6 mb-40" *ngFor="let project of projects">
            <div class="portfolio-card">
              <img src="assets/imgs/page/homepage1/service1.png" alt="{{ project.title }}" class="img-fluid mb-20">
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <small class="text-muted">{{ project.category }}</small>
            </div>
          </div>
        </div>
        
        <div class="row mt-50">
          <div class="col-12 text-center">
            <h2 class="mb-30">Have a project in mind?</h2>
            <a routerLink="/contact" class="btn-primary btn-lg">Start Your Project</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './portfolio.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioComponent {
  projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration and inventory management.',
      category: 'Web Development'
    },
    {
      title: 'Mobile Fitness App',
      description: 'Cross-platform fitness tracking application with real-time data sync.',
      category: 'Mobile Development'
    },
    {
      title: 'Cloud Migration Project',
      description: 'Enterprise application migration to AWS with zero downtime.',
      category: 'Cloud Solutions'
    },
    {
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard with real-time data visualization and reporting.',
      category: 'Web Development'
    },
    {
      title: 'Restaurant Management',
      description: 'Complete POS and order management system for restaurant chain.',
      category: 'Web Development'
    },
    {
      title: 'Healthcare App',
      description: 'HIPAA-compliant mobile app for patient management and telemedicine.',
      category: 'Mobile Development'
    }
  ];
}

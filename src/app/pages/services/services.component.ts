import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="section">
      <div class="container">
        <h1 class="display-4 mb-50 text-center">Our Services</h1>
        
        <div class="row">
          <div class="col-lg-6 mb-40">
            <div class="card">
              <div class="card-body">
                <h3 class="card-title">Web Development</h3>
                <p class="card-text">Build scalable, responsive web applications with cutting-edge technologies. We create high-performance digital experiences tailored to your business needs.</p>
                <a routerLink="/contact" class="btn-primary">Learn More</a>
              </div>
            </div>
          </div>
          
          <div class="col-lg-6 mb-40">
            <div class="card">
              <div class="card-body">
                <h3 class="card-title">Mobile App Development</h3>
                <p class="card-text">Create powerful iOS and Android applications that engage users. Our mobile experts deliver intuitive, feature-rich apps optimized for performance.</p>
                <a routerLink="/contact" class="btn-primary">Learn More</a>
              </div>
            </div>
          </div>
          
          <div class="col-lg-6 mb-40">
            <div class="card">
              <div class="card-body">
                <h3 class="card-title">Cloud Solutions</h3>
                <p class="card-text">Migrate and manage your infrastructure securely in the cloud. Leverage scalable cloud services for better reliability, performance, and cost efficiency.</p>
                <a routerLink="/contact" class="btn-primary">Learn More</a>
              </div>
            </div>
          </div>
          
          <div class="col-lg-6 mb-40">
            <div class="card">
              <div class="card-body">
                <h3 class="card-title">UI/UX Design</h3>
                <p class="card-text">Design beautiful and intuitive user experiences. We combine creativity with user research to create interfaces that delight and engage users.</p>
                <a routerLink="/contact" class="btn-primary">Learn More</a>
              </div>
            </div>
          </div>
        </div>
        
        <div class="row mt-50">
          <div class="col-12 text-center">
            <h2 class="mb-30">Ready to get started?</h2>
            <a routerLink="/contact" class="btn-primary btn-lg">Contact Us Today</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './services.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {}

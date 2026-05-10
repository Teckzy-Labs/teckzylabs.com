import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <h1 class="display-4 mb-30">About TeckzyLabs</h1>
            <p class="font-lg mb-20">
              TeckzyLabs is a leading technology solutions provider dedicated to transforming businesses through innovative digital solutions.
            </p>
            <p class="font-lg mb-20">
              With years of experience in web development, mobile applications, and cloud solutions, we help companies achieve their digital transformation goals.
            </p>
            <p class="font-lg mb-30">
              Our team of expert developers and designers work collaboratively to deliver high-quality solutions that exceed expectations.
            </p>
            <a routerLink="/contact" class="btn-primary">Get In Touch</a>
          </div>
          <div class="col-lg-6">
            <img src="assets/imgs/page/homepage1/banner.png" alt="About TeckzyLabs" class="img-fluid">
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {}

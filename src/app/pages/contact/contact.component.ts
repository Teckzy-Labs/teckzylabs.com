import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <section class="section">
      <div class="container">
        <h1 class="display-4 mb-50 text-center">Get In Touch</h1>
        
        <div class="row">
          <div class="col-lg-6">
            <form class="contact-form">
              <div class="form-group mb-30">
                <input type="text" class="form-control" placeholder="Your Name" required>
              </div>
              
              <div class="form-group mb-30">
                <input type="email" class="form-control" placeholder="Your Email" required>
              </div>
              
              <div class="form-group mb-30">
                <input type="text" class="form-control" placeholder="Subject" required>
              </div>
              
              <div class="form-group mb-30">
                <textarea class="form-control" rows="5" placeholder="Your Message" required></textarea>
              </div>
              
              <button type="submit" class="btn-primary">Send Message</button>
            </form>
          </div>
          
          <div class="col-lg-6">
            <div class="contact-info">
              <h2 class="mb-40">Contact Information</h2>
              
              <div class="info-box mb-40">
                <h4 class="mb-15">Email</h4>
                <a href="mailto:teckzy.co@gmail.com" class="font-lg">teckzy.co&#64;gmail.com</a>
              </div>
              
              <div class="info-box mb-40">
                <h4 class="mb-15">Phone</h4>
                <a href="tel:+917905873582" class="font-lg">(+91) 7905873582</a>
              </div>
              
              <div class="info-box mb-40">
                <h4 class="mb-15">Location</h4>
                <p class="font-lg">Bangalore, India<br>Tech Innovation Hub</p>
              </div>
              
              <div class="info-box">
                <h4 class="mb-15">Business Hours</h4>
                <p class="font-lg">Monday - Saturday<br>9:00 AM - 6:00 PM IST</p>
              </div>
              
              <div class="box-socials mt-40">
                <a class="icon-socials icon-instagram" href="https://instagram.com" target="_blank"></a>
                <a class="icon-socials icon-facebook" href="https://facebook.com" target="_blank"></a>
                <a class="icon-socials icon-linkedin" href="https://linkedin.com" target="_blank"></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {}

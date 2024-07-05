import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ModeSwitcherComponent } from '../mode-switcher/mode-switcher.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ModeSwitcherComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent {
  mobileMenuOpen = false;

  menus = [
    {
      name: 'Homepage',
      link: '/index.html',
      active: true,
      children: [
        { name: 'Homepage 1', link: '/index.html' },
        { name: 'Homepage 2', link: '/index-2.html' },
        { name: 'Homepage 3', link: '/index-3.html' },
        { name: 'Homepage 4', link: '/index-4.html' },
        { name: 'Homepage 5', link: '/index-5.html' },
        { name: 'Homepage 6', link: '/index-6.html' },
      ],
    },
    {
      name: 'Our Company',
      link: '#',
      children: [
        { name: 'About Us', link: '/about-1.html' },
        { name: 'About Me', link: '/about-2.html' },
        { name: 'Our Team', link: '/team.html' },
        { name: 'Our Services', link: '/service-1.html' },
      ],
    },
    {
      name: 'Portfolio',
      link: '#',
      children: [
        { name: 'Portfolio List 1', link: '/portfolio.html' },
        { name: 'Portfolio List 2', link: '/portfolio-2.html' },
        // Add more portfolio items as needed
      ],
    },
    {
      name: 'Blog',
      link: '/blog.html',
      children: [
        { name: 'Blog Archive 1', link: '/blog.html' },
        { name: 'Blog Archive 2', link: '/blog-2.html' },
        // Add more blog archive items as needed
      ],
    },
    {
      name: 'Pages',
      link: '#',
      children: [
        { name: 'Product Single', link: '/single-product.html' },
        { name: 'Contact', link: '/contact.html' },
        { name: 'Register', link: '/register.html' },
        { name: 'Login', link: '/login.html' },
        { name: 'Coming Soon', link: '/coming-soon.html' },
      ],
    },
    {
      name: 'Contact',
      link: '/contact.html',
    },
  ];
//     if (isMobile) {
//         var header = $(".sticky-bar");
//         var win = $(window);
//         win.on("scroll", function () {
//             var scroll = win.scrollTop();
//             if (scroll < 200) {
//                 header.removeClass("stick");
//             } else {
//                 header.addClass("stick");
//             }
//         });
//     }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
  closeMobileMenu() {
    // Implement close logic for mobile menu
    console.log('Closing mobile menu');
  }
}

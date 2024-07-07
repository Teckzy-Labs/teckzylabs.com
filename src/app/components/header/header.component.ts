import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  Renderer2,
  ViewEncapsulation,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ModeSwitcherComponent } from '../mode-switcher/mode-switcher.component';
import { ParallexItemDirective } from '../../directives/parallex-item.directive';
import { JscdService } from '../../utils/jscd.service';
import { ICustomWindow, WindowRefService } from '../services/window.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ModeSwitcherComponent,
    ParallexItemDirective,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent {
  mobileMenuOpen = false;
  private _window!: Window;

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

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
  closeMobileMenu() {
    // Implement close logic for mobile menu
    console.log('Closing mobile menu');
  }

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID)
    private platformId: any,
    private jscd: JscdService,
    private windowRef: WindowRefService,
    private renderer: Renderer2,
    @Inject(DOCUMENT)
    private document: any
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
    }
  }

  ngAfterViewInit(): void {
    this.setupAnimations();
  }

  setupAnimations(): void {
    if (isPlatformBrowser(this.platformId)) {
      this._window = this.windowRef.nativeWindow as Window;
      const { isMobile } = this.jscd.onResize();

      if (!isMobile) {
        const header = this.el.nativeElement;
        // const win = window;

        this.renderer.listen(this._window, 'scroll', () => {
          const scroll =
            this._window.pageYOffset || this.document.documentElement.scrollTop;

          if (scroll < 200) {
            // Fix: Add direct Selector
            this.renderer.removeClass(header.children[0], 'stick');
          } else {
            this.renderer.addClass(header.children[0], 'stick');
          }
        });
      }
    }
  }
}

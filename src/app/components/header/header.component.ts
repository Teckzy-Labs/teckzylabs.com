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
      name: 'Home',
      link: '/',
      active: true,
    },
    {
      name: 'About',
      link: '/about',
    },
    {
      name: 'Services',
      link: '/services',
      children: [
        { name: 'Web Development', link: '/services' },
        { name: 'Mobile App Development', link: '/services' },
        { name: 'Cloud Solutions', link: '/services' },
        { name: 'UI/UX Design', link: '/services' },
      ],
    },
    {
      name: 'Portfolio',
      link: '/portfolio',
    },
    {
      name: 'Blog',
      link: '/blog',
    },
    {
      name: 'Contact',
      link: '/contact',
    },
  ];

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
  
  closeMobileMenu() {
    this.mobileMenuOpen = false;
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

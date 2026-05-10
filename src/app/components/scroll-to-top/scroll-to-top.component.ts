import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';
import { gsap } from 'gsap/gsap-core';
import ScrollToPlugin from 'gsap/ScrollToPlugin';
import { ScrollService } from '../services/scroll-service';
import { JscdService } from '../../utils/jscd.service';

gsap.registerPlugin(ScrollToPlugin);

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scroll-to-top.component.html',
  styleUrl: './scroll-to-top.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollToTopComponent {
  //     // ================================================================
  //     // Scroll to top
  //     // Requires "GSAP ScrollToPlugin" (https://greensock.com/docs/v2/Plugins/ScrollToPlugin)
  //     // ================================================================

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID)
    private platformId: any,
    private renderer: Renderer2,
    private scrollService: ScrollService,
    private jscd: JscdService
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
    }
  }

  ngAfterViewInit(): void {
    this.setupScrollAnimations();
  }

  setupScrollAnimations(): void {
    if (isPlatformBrowser(this.platformId)) {
      console.log(this.el);
      const target = this.el.nativeElement;
      // if (!isMobile) {
      //     // Not for mobile devices!
      //     if ($("body").hasClass("alith-smooth-scroll")) {
      //         var $scrollbar = Scrollbar.init(document.getElementById("scroll-container"));
      //         gsap.to($scrollbar, { duration: 1.5, scrollTo: { y: 0, autoKill: true }, ease: Expo.easeInOut });
      //     } else {
      //         $("html,body").animate({ scrollTop: 0 }, 800);
      //     }
      // } else {
      //     $("html,body").animate({ scrollTop: 0 }, 800);
      // }
      // return false;
    }
  }
  animateElement() {}
  scrollToTop(e:any): void {
    e.preventDefault()
    let { isMobile } = this.jscd.onResize();
    if (!isMobile) {
      if (document.body.classList.contains('alith-smooth-scroll')) {
        const elem = document.getElementById('scroll-container');
        if (elem) {
          this.scrollService.scrollToTopGSAP(elem);
        } else {
          this.scrollService.scrollToTopSmooth();
        }
      } else {
        this.scrollService.scrollToTopSmooth();
      }
    } else {
      this.scrollService.scrollToTopSmooth();
    }
  }
}

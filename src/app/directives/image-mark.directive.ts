import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { gsap } from 'gsap/gsap-core';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from 'gsap/Observer';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Draggable } from 'gsap/Draggable';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { EaselPlugin } from 'gsap/EaselPlugin';
import { PixiPlugin } from 'gsap/PixiPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(
  ScrollTrigger,
  Observer,
  ScrollToPlugin,
  Draggable,
  MotionPathPlugin,
  EaselPlugin,
  PixiPlugin,
  TextPlugin,
  CustomEase
);
// <div class="image-mark" appImageMark></div>
// <div class="image-mark-scroll" appImageMark [scroll]="true"></div>
@Directive({
  selector: '[appImageMark]',
  standalone: true,
})
export class ImageMarkDirective {
  @Input() scroll: boolean = false;
  isMobile: boolean;

  constructor(private el: ElementRef) {
    this.isMobile = window.innerWidth <= 768;
  }

  ngAfterViewInit(): void {
    if (this.scroll) {
      this.handleScrollAnimation();
    } else {
      this.handleInitialAnimation();
    }
  }

  handleInitialAnimation(): void {
    const element = this.el.nativeElement;
    if (element) {
      gsap.from(element, {
        duration: 2,
        width: '100%',
        ease: 'power3.inOut',
        delay: 0.5,
      });
    }
  }

  handleScrollAnimation(): void {
    const element = this.el.nativeElement;
    if (!this.isMobile) {
      gsap.to(element, {
        width: 0,
        ease: 'power3.inOut',
        duration: 1,
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
        },
      });
    } else {
      element.remove();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.isMobile = (event.target as Window).innerWidth <= 768;
  }

  // ngOnDestroy(): void {
  //   ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  // }
}

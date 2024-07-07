import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Renderer2,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  HostListener,
} from '@angular/core';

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
gsap.registerPlugin(ScrollTrigger);

@Directive({
  selector: '[appParallexImage]',
  standalone: true,
})
export class ParallexImageDirective implements AfterViewInit {
  private wrapper!: HTMLElement;
  private item!: HTMLElement;
  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID)
    private platformId: any,
    private renderer: Renderer2
  ) {}


  ngAfterViewInit(): void {
    this.setupScrollAnimations();
  }

  wrapElement(element: HTMLElement, wrapperHtml?: string) {
    const wrapper = this.renderer.createElement('div');
    const wrapperInner = this.renderer.createElement('div');
    this.renderer.addClass(wrapper, 'parallax-image-wrap');
    this.renderer.addClass(wrapperInner, 'parallax-image-inner');
    this.renderer.addClass(wrapper, 'o-hidden');
    this.renderer.appendChild(wrapper, wrapperInner);
    this.renderer.insertBefore(element.parentElement, wrapper, element);
    this.renderer.appendChild(wrapperInner, element);
    return { wrapper, wrapperInner };
  }

  setupScrollAnimations(): void {
    if (isPlatformBrowser(this.platformId)) {
      let imageParallax =
        this.el.nativeElement.querySelectorAll('.parallax-image');
      if (imageParallax.length > 0) {
        imageParallax.forEach((item: HTMLElement) => {
          let { wrapper, wrapperInner } = this.wrapElement(
            item,
            'parallax-image-inner'
          );
          const tlImageParallax = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              onEnter: () => {
                if (tlImageParallax) {
                  tlImageParallax.scrollTrigger?.refresh();
                }
              },
            },
          });

          tlImageParallax.to(item, { yPercent: 30, ease: 'none' });

          const tlAipZoomIn = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 99%',
            },
          });

          tlAipZoomIn.from(wrapperInner, {
            duration: 1.5,
            autoAlpha: 0,
            scale: 1.2,
            ease: 'Power2.easeOut',
            clearProps: 'all',
          });
        });
      }
      console.log('[ParallexImage]- Loaded');
    }
  }

  // constructor() {}
}

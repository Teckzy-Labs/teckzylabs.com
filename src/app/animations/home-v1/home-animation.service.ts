import { DOCUMENT } from '@angular/common';
import {
  Inject,
  inject,
  Injectable,
  Renderer2,
  RendererFactory2,
} from '@angular/core';
import { gsap } from 'gsap';

@Injectable({
  providedIn: 'root',
})
export class HomeAniationService {
  constructor(
    private rendererFactory: RendererFactory2,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
  }

  private animations: gsap.core.Tween[] = [];
  private scrollTriggers: ScrollTrigger[] = [];
  private renderer!: Renderer2;

  timeLineAnimation() {
    let timeline = gsap.timeline();
    const pageAppear = this.document.querySelectorAll('.appear');
    if (pageAppear.length) {
      gsap.from(pageAppear, {
        duration: 2,
        y: 40,
        autoAlpha: 0,
        stagger: 0.3,
        ease: 'expo.out',
        clearProps: 'all',
        delay: 1.5,
      });
    }
  }


  addMenuIconEvents() {
    const menuIcons = document.querySelectorAll('.hover-rotate');
    if (menuIcons.length > 0) {
      menuIcons.forEach((menuIcon) => {
        menuIcon.addEventListener('mouseenter', () => {
          gsap.to(menuIcon, {
            duration: 1,
            rotation: '+=360',
            ease: 'linear',
            repeat: -1,
          });
        });
        menuIcon.addEventListener('mouseleave', () => {
          gsap.killTweensOf(menuIcon);
        });
      });
    }
  }

  registerAllHomev1Animations() {
    this.timeLineAnimation();
    this.addMenuIconEvents();
  }
}

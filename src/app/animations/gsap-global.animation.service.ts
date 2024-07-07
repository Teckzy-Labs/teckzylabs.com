import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { gsap } from 'gsap';

import { CustomEase } from 'gsap/CustomEase';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from 'gsap/Observer';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Draggable } from 'gsap/Draggable';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { EaselPlugin } from 'gsap/EaselPlugin';
import { PixiPlugin } from 'gsap/PixiPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { JscdService } from '../utils/jscd.service';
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

@Injectable({
  providedIn: 'root',
})
export class GSAPGlobalAnimationService {
  constructor(
    private rendererFactory: RendererFactory2,
    private gscd: JscdService
  ) {
    this.renderer = this.rendererFactory.createRenderer(null, null);
  }
  numberWithCommas(x: number) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  private animations: gsap.core.Tween[] = [];
  private scrollTriggers: ScrollTrigger[] = [];
  private renderer!: Renderer2;

  animateToElements(
    selectorOrElement: string | Element,
    animation: gsap.TweenVars
  ): void {
    let elements: NodeListOf<Element>;

    if (typeof selectorOrElement === 'string') {
      elements = document.querySelectorAll(selectorOrElement);
    } else {
      elements = [selectorOrElement] as unknown as NodeListOf<Element>;
    }

    elements.forEach((element) => {
      gsap.to(element, animation);
    });
  }

  animateFromElements(
    selectorOrElement: string | Element,
    animation: gsap.TweenVars
  ): void {
    let elements: NodeListOf<Element>;

    if (typeof selectorOrElement === 'string') {
      elements = document.querySelectorAll(selectorOrElement);
    } else {
      elements = [selectorOrElement] as unknown as NodeListOf<Element>;
    }

    elements.forEach((element) => {
      gsap.from(element, animation);
    });
  }

  horizontalRailAnimation() {
    let { isMobile } = this.gscd.onResize();
    if (!isMobile) {
      let horizontalItem = document.querySelectorAll('.horizontal-item');
      let sectionsRail: NodeListOf<HTMLElement> =
        document.querySelectorAll('.horizontal-rail');

      sectionsRail.forEach((element: HTMLElement) => {
        this.animateToElements(element, {
          xPercent: -100 * (horizontalItem.length - 1),
          ease: 'none',
          scrollTrigger: {
            trigger: '.horizontal-wrap',
            pin: '.horizontal-wrap',
            scrub: true,
            start: 'top top',
            end: () => `+=${element.offsetWidth}`,
          },
        });
      });
    }
  }
  appearTimeLineAnimation() {
    var tl = gsap.timeline();
    let pageAppear = document.querySelectorAll('.appear');
    pageAppear.forEach((element) => {
    
        tl.from(
          element,
          {
            duration: 2,
            y: 40,
            autoAlpha: 0,
            stagger: 0.3,
            ease: Expo.easeOut,
            clearProps: 'all',
          },
          1.5
        );
      
    });
  }
}

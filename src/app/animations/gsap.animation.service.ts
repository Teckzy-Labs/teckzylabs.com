import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { gsap } from 'gsap/all';

import { CustomEase } from 'gsap/CustomEase';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from 'gsap/Observer';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Draggable } from 'gsap/Draggable';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { EaselPlugin } from 'gsap/EaselPlugin';
import { PixiPlugin } from 'gsap/PixiPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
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
export class GsapAnimationsService {
  constructor(private rendererFactory: RendererFactory2) {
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

  setupScrollAnimations(): void {
    this.animateToElements('.scroll-move-left2', {
      x: -400,
      duration: 1.5,
      scrollTrigger: {
        trigger: '.scroll-move-left2',
        start: 'top 100%',
        scrub: 2,
      },
    });

    this.animateToElements('.scroll-move-up', {
      y: -400,
      duration: 1.5,
      scrollTrigger: {
        trigger: '.scroll-move-up',
        start: 'top 20%',
        scrub: 2,
      },
    });

    this.animateToElements('.grow-up', {
      autoAlpha: 1,
      duration: 2,
      scale: 1,
      scrollTrigger: {
        trigger: '.grow-up',
        start: 'top 90%',
      },
      stagger: 0.2,
    });

    this.animateToElements('.scroll-zoom-in', {
      scrollTrigger: {
        trigger: '.scroll-zoom-in',
        start: 'top 10%',
        scrub: 2,
      },
      scale: 1.2,
    });

    this.animateToElements('.scroll-zoom-in-2', {
      scrollTrigger: {
        trigger: '.scroll-zoom-in-2',
        start: 'top 90%',
        scrub: 2,
      },
      scale: 1,
    });
  }
  rotateAnimation(): void {
    const animationRotate = document.querySelectorAll('.animation-rotate');
    animationRotate.forEach((element) => {
      gsap.to(element, {
        duration: 2,
        rotation: 360,
        ease: 'linear',
        repeat: -1,
      });
    });
  }

  scrollRotateAnimation(): void {
    const scrollRotate = document.querySelectorAll('.scroll-rotate');
    scrollRotate.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          scrub: 2,
        },
        rotation: 720,
      });
    });
  }

  scrollMoveRightAnimation(): void {
    const scrollMoveRight = document.querySelectorAll('.scroll-move-right');
    scrollMoveRight.forEach((element) => {
      gsap.to(element, {
        x: 500,
        duration: 1.5,
        scrollTrigger: {
          trigger: element,
          start: 'top 30%',
          scrub: 2,
        },
      });
    });
  }

  scrollMoveLeftAnimation(): void {
    const scrollMoveLeft = document.querySelectorAll('.scroll-move-left');
    scrollMoveLeft.forEach((element) => {
      gsap.to(element, {
        x: -500,
        duration: 1.5,
        scrollTrigger: {
          trigger: element,
          start: 'top 30%',
          scrub: 2,
        },
      });
    });
  }

  scrollMoveRight2Animation(): void {
    const scrollMoveRight2 = document.querySelectorAll('.scroll-move-right2');
    scrollMoveRight2.forEach((element) => {
      gsap.to(element, {
        x: 800,
        duration: 1.5,
        scrollTrigger: {
          trigger: element,
          start: 'top 100%',
          scrub: 2,
        },
      });
    });
  }

  scrollMoveLeft2Animation(): void {
    const scrollMoveLeft2 = document.querySelectorAll('.scroll-move-left2');
    scrollMoveLeft2.forEach((element) => {
      gsap.to(element, {
        x: -400,
        duration: 1.5,
        scrollTrigger: {
          trigger: element,
          start: 'top 100%',
          scrub: 2,
        },
      });
    });
  }

  scrollMoveUpAnimation(): void {
    const scrollMoveUp = document.querySelectorAll('.scroll-move-up');
    scrollMoveUp.forEach((element) => {
      gsap.to(element, {
        y: -400,
        duration: 1.5,
        scrollTrigger: {
          trigger: element,
          start: 'top 20%',
          scrub: 2,
        },
      });
    });
  }

  growUpAnimation(): void {
    const growUp = document.querySelectorAll('.grow-up');
    growUp.forEach((element) => {
      gsap.fromTo(
        element,
        {
          autoAlpha: 0.5,
          scale: 0.7,
        },
        {
          autoAlpha: 1,
          duration: 2,
          scale: 1,
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
          },
          stagger: 0.2,
        }
      );
    });
  }

  scrollZoomInAnimation(): void {
    const scrollZoomIn = document.querySelectorAll('.scroll-zoom-in');
    scrollZoomIn.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 10%',
          scrub: 2,
        },
        scale: 1.2,
      });
    });
  }

  scrollZoomIn2Animation(): void {
    const scrollZoomIn2 = document.querySelectorAll('.scroll-zoom-in-2');
    scrollZoomIn2.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
          scrub: 2,
        },
        scale: 1,
      });
    });
  }

  scrollZoomOutAnimation(): void {
    const scrollZoomOut = document.querySelectorAll('.scroll-zoom-out');
    scrollZoomOut.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 5%',
          scrub: 2,
        },
        scale: 0.5,
      });
    });
  }

  //   reduceBorderRadiusAnimation(): void {
  //     const reduceBorderRadius = document.querySelectorAll(
  //       '.scoll-reduce-border-wraper'
  //     );
  //     reduceBorderRadius.forEach((element) => {
  //       gsap.to(element, {
  //         scrollTrigger: {
  //           trigger: element,
  //           start: 'top 98%',
  //           end: 'top 50%',
  //           duration: 0,
  //           scrub: 2,
  //         },
  //         borderRadius: '0',
  //       });
  //     });
  //   }

  //   revealImageAnimation(): void {
  //     const revealContainers = document.querySelectorAll('.reveal-img');
  //     revealContainers.forEach((element) => {
  //       const image = element.querySelector('img');
  //       const tl4 = gsap.timeline({
  //         scrollTrigger: {
  //           trigger: element,
  //           toggleActions: 'restart none none reset',
  //         },
  //       });

  //       tl4.set(element, { autoAlpha: 1 });
  //       tl4.from(element, 1.5, {
  //         xPercent: -100,
  //         ease: Power2.out,
  //       });
  //       tl4.from(image, 1.5, {
  //         xPercent: 100,
  //         scale: 1.3,
  //         delay: -1.5,
  //         ease: Power2.out,
  //       });
  //     });
  //   }

  // With TextUp Directive
  textUpAnimation(): void {
    const revealTexts = document.querySelectorAll('.reveal-text');
    revealTexts.forEach((element) => {
      gsap.set(element, { y: 120, opacity: 0 });
      gsap.to(element, {
        duration: 1,
        y: 0,
        opacity: 1,
        ease: 'power3.easeOut',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  }

  fadeInUpAnimation(): void {
    const fadeInUp = document.querySelectorAll('.fadeInUp');
    fadeInUp.forEach((element) => {
      gsap.fromTo(
        element,
        {
          opacity: 0,
          scale: 0.8,
          y: 150,
        },
        {
          opacity: 1,
          duration: 1.5,
          scale: 1,
          y: 0,
        }
      );
    });
  }

  scrollMoveUp2Animation(): void {
    const scrollMoveUp2 = document.querySelectorAll('.scroll-move-up-2');
    scrollMoveUp2.forEach((element) => {
      gsap.to(element, {
        y: -100,
        duration: 1.5,
        scrollTrigger: {
          trigger: element,
          start: 'top 70%',
          scrub: 2,
        },
      });
    });
  }

  scrollMoveUp3Animation(): void {
    const scrollMoveUp3 = document.querySelectorAll('.scroll-move-up-3');
    scrollMoveUp3.forEach((element) => {
      gsap.to(element, {
        y: -80,
        duration: 2,
        scrollTrigger: {
          trigger: element,
          start: 'top 70%',
          scrub: 2,
        },
      });
    });
  }
  pageTrasitionAnimation(): void {
    if (document.body.classList.contains('page-transition')) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          this.renderer.setStyle(
            document.querySelector('.page-loader'),
            'display',
            'none'
          );
        }, 800);
        gsap.to('.bar', {
          duration: 1.5,
          height: 0,
          stagger: {
            amount: 0.5,
          },
          ease: 'power4.inOut',
        });
      });
    } else {
      this.renderer.setStyle(
        document.querySelector('.page-loader'),
        'display',
        'none'
      );
    }
  }

  registerCustomAniation(selector: string, options: any): void {}

  btnFilterAnimation() {
    let btnTags = document.querySelectorAll('.btn-tags.btn-filter');
    btnTags.forEach((btnTags) => {
      this.animateFromElements(btnTags, {
        duration: 2,
        scale: 0.8,
        opacity: 0,
        delay: 0,
        stagger: 0.2,
        ease: 'elastic',
        force3D: true,
        scrollTrigger: {
          trigger: btnTags,
          start: 'top 80%',
        },
      });
    });
  }

  countUpAnimation() {
    const countItem = document.querySelectorAll('.count');
    countItem.forEach((countItem) => {
      gsap.from(countItem, {
        textContent: 0,
        duration: 4,
        ease: 'power1.in',
        snap: { textContent: 1 },
        stagger: {
          onUpdate: () => {
            countItem.innerHTML = this.numberWithCommas(
              Math.ceil(countItem.textContent as any)
            );
          },
        },
        scrollTrigger: {
          trigger: countItem,
          start: 'top 90%',
          end: 'top 5%',
        },
      });
    });
  }

  textFadeAnimation() {
    let TextOpacity = gsap.utils.toArray('.text-opacity');
    TextOpacity.forEach((txtOpacity: any) => {
      var spanOpacity = txtOpacity.querySelectorAll('span');
      gsap.to(spanOpacity, {
        scrollTrigger: {
          trigger: txtOpacity,
          start: 'top 85%',
          end: () => `+=${txtOpacity.offsetHeight}`,
          scrub: 1,
        },
        duration: 1,
        opacity: 1,
        stagger: 0.5,
        ease: 'none',
      });
    });
  }
  reduceBorderAnimation() {
    let reduceBorderRadius = document.querySelectorAll(
      '.scoll-reduce-border-wraper'
    );

    reduceBorderRadius.forEach((element) => {
      this.animateToElements(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 98%',
          end: 'top 50%',
          scrub: 2,
        },
        duration: 0,
        borderRadius: '0',
      });
    });
  }

  //CountUp
}

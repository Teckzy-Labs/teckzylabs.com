import { Injectable } from '@angular/core';
import Scrollbar from 'smooth-scrollbar';
@Injectable({
  providedIn: 'root',
})
export class ScrollService {
  //   scrollToTop(duration: number = 800): void {
  //     const start = window.pageYOffset;
  //     const startTime = performance.now();

  //     const easeOutQuad = (t: number) => t * (2 - t);

  //     const animateScroll = (currentTime: number) => {
  //       const timeElapsed = currentTime - startTime;
  //       const progress = Math.min(timeElapsed / duration, 1);
  //       const easeProgress = easeOutQuad(progress);

  //       window.scrollTo(0, start * (1 - easeProgress));

  //       if (timeElapsed < duration) {
  //         requestAnimationFrame(animateScroll);
  //       }
  //     };

  //     requestAnimationFrame(animateScroll);
  //   }


  scrollToTopSmooth(duration: number = 800): void {
    const start = window.pageYOffset;
    const startTime = performance.now();

    const easeOutQuad = (t: number) => t * (2 - t);

    const animateScroll = (currentTime: number) => {
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const easeProgress = easeOutQuad(progress);

      window.scrollTo(0, start * (1 - easeProgress));

      if (timeElapsed < duration) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  }

  scrollToTopGSAP(elem: HTMLElement): void {
    const scrollbar = Scrollbar.init(elem);
    gsap.to(scrollbar, {
      duration: 1.5,
      scrollTo: { y: 0, autoKill: true },
      ease: 'Expo.easeInOut',
    });
  }
}

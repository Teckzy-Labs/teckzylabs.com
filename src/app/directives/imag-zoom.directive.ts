import { Directive, ElementRef, AfterViewInit } from '@angular/core';
import { gsap } from 'gsap';

@Directive({
  selector: '[appImageZoomIn]',
  standalone:true
})
export class ImageZoomInDirective implements AfterViewInit {

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    this.applyZoomInEffect();
  }

  private applyZoomInEffect(): void {
    const element = this.el.nativeElement;

    if (element) {
      gsap.from(element, {
        duration: 2,
        scale: 0,
        ease: 'power3.inOut',
        delay: 0
      });
    }
  }
}

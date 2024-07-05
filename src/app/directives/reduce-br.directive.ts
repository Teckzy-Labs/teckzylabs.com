import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Renderer2,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
} from '@angular/core';

@Directive({
  selector: '[appScrollReduceBorderRadius]',
  standalone: true,
})
export class ScrollReduceBorderRadiusDirective implements AfterViewInit {
  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID)
    private platformId: any,
    private renderer: Renderer2
  ) {}

  ngAfterViewInit(): void {
    this.setupScrollAnimations();
  }

  setupScrollAnimations(): void {
    if (isPlatformBrowser(this.platformId)) {
      const elements = this.el.nativeElement.querySelectorAll(
        '.scoll-reduce-border-radius'
      );
      elements.forEach((element: HTMLElement) => {
        const wrapper = this.renderer.createElement('div');
        this.renderer.addClass(wrapper, 'scoll-reduce-border-wraper');
        this.renderer.insertBefore(element.parentNode, wrapper, element);
        this.renderer.appendChild(wrapper, element);
      });
    }
  }
}

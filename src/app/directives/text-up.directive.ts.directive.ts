import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Renderer2,
  AfterViewInit,
  HostListener,
  Inject,
  PLATFORM_ID,
} from '@angular/core';

@Directive({
  selector: '[appTextUp]',
  standalone: true,
})
export class TextUpDirective implements AfterViewInit {
  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID)
    private platformId: any
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.applyTextUpEffect();
    }
  }

  @HostListener('window:resize')
  onResize() {
    if (isPlatformBrowser(this.platformId)) {
      this.applyTextUpEffect();
    }
  }

  private applyTextUpEffect(): void {
    const element = this.el.nativeElement;
    const windowWidth = window.innerWidth;

    // Remove existing wrappers to avoid duplication on resize
    this.removeExistingWrappers();

    if (windowWidth > 500) {
      const revealTextCover = this.renderer.createElement('div');
      const revealText = this.renderer.createElement('div');

      this.renderer.addClass(revealTextCover, 'reveal-text-cover');
      this.renderer.addClass(revealText, 'reveal-text');

      this.renderer.appendChild(revealTextCover, revealText);
      this.renderer.appendChild(revealText, element.cloneNode(true));
      this.renderer.insertBefore(element.parentNode, revealTextCover, element);
      this.renderer.removeChild(element.parentNode, element);
    }
  }

  private removeExistingWrappers(): void {
    const element = this.el.nativeElement;
    const revealTextCover = element.parentElement?.parentElement;
    if (
      revealTextCover &&
      revealTextCover.classList.contains('reveal-text-cover')
    ) {
      const originalElement = revealTextCover.querySelector('.text-up');
      if (originalElement) {
        this.renderer.insertBefore(
          revealTextCover.parentNode,
          originalElement,
          revealTextCover
        );
        this.renderer.removeChild(revealTextCover.parentNode, revealTextCover);
      }
    }
  }
}

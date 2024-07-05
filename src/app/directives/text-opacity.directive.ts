import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Inject,
  PLATFORM_ID,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appTextOpacity]',
  standalone: true,
})
export class TextOpacityDirective {
  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID)
    private platformId: any,
    private renderer: Renderer2
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const element = this.el.nativeElement;

      if (element.classList.contains('text-opacity')) {
        const words = element.textContent?.trim().split(' ');
        if (words && words.length > 0) {
          element.innerHTML = ''; // Clear the element's content

          words.forEach((word: string) => {
            const span = this.renderer.createElement('span');
            this.renderer.appendChild(
              span,
              this.renderer.createText(word + ' ')
            );
            this.renderer.appendChild(element, span);
          });
        }
      }
    }
  }
}

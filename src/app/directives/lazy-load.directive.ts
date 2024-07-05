import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLazyLoad]',
  standalone: true,
})
export class LazyLoadDirective {

  // replace with a ported LazyLoad Directiev for Angular 
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit() {
    this.renderer.addClass(this.el.nativeElement, 'lazy');
    this.lazyLoadImage();
  }

  private lazyLoadImage() {
    const img = this.el.nativeElement;
    const config = {
      rootMargin: '0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, self) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.loadImage();
          self.unobserve(entry.target);
        }
      });
    }, config);

    observer.observe(img);
  }

  private loadImage() {
    const img = this.el.nativeElement;
    const src = img.getAttribute('data-src');
    if (!src) {
      return;
    }
    img.src = src;
    img.classList.remove('lazy');
  }
}

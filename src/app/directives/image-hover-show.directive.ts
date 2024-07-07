import {
  Directive,
  ElementRef,
  Renderer2,
  AfterViewInit,
  HostListener,
} from '@angular/core';
import { gsap } from 'gsap/gsap-core';

// <div class="image-show-item" appImageHoverShow>
//   <img src="path/to/image.jpg" class="project__img">
// </div>
@Directive({
  selector: '[appImageHoverShow]',
})
export class ImageHoverShowDirective implements AfterViewInit {
  private tlImageShow!: gsap.core.Timeline;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.applyHoverShowEffect();
  }

  private applyHoverShowEffect(): void {
    const target = this.el.nativeElement;
    const image = target.querySelector('.project__img');

    this.tlImageShow = gsap.timeline();
    this.tlImageShow
      .fromTo(
        image,
        {
          autoAlpha: 0,
          duration: 1,
          clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
        },
        {
          autoAlpha: 1,
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        },
        '>-0.5'
      )
      .pause();

    target.anim = this.tlImageShow.play().reversed(true);

    this.renderer.listen(target, 'mouseenter', () => this.animateImg(target));
    this.renderer.listen(target, 'mouseleave', () => this.animateImg(target));
    this.renderer.listen(target, 'mousemove', (e) =>
      this.onMouseMove(e, image)
    );
  }

  private animateImg(target:any): void {
    target.anim.reversed(!target.anim.reversed());
  }

  private onMouseMove(e: MouseEvent, image: HTMLElement): void {
    const xpos = e.offsetX;
    const ypos = e.offsetY;
    gsap.to(image, { x: xpos, y: ypos });
  }
}

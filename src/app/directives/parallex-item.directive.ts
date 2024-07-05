import { isPlatformBrowser } from '@angular/common';
import {
  Directive,
  ElementRef,
  Renderer2,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  HostListener,
} from '@angular/core';
import { gsap } from 'gsap/gsap-core';
@Directive({
  selector: '[appParallexItem]',
  standalone: true,
})
export class ParallexItemDirective implements AfterViewInit {
  private wrapper!: HTMLElement;
  private item!: HTMLElement;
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
      console.log('[ParallexItem]- Loaded')
      this.item = this.el.nativeElement;
      this.wrapper = this.renderer.createElement('div');
      this.renderer.addClass(this.wrapper, 'parallax-item-wrap');
      this.renderer.insertBefore(this.item.parentNode, this.wrapper, this.item);
      this.renderer.appendChild(this.wrapper, this.item);
      // $(".parallax-item").wrap('<div class="parallax-item-wrap"></div>');
      // const itemWraps = document.querySelectorAll(".parallax-item-wrap");
      // const calcValue = (value, inputMax, inputMin, outputMax, outputMin) => {
      //     const percent = (value - inputMin) / (inputMax - inputMin);
      //     const output = percent * (outputMax - outputMin) + outputMin;
      //     return output;
      // };

      // itemWraps.forEach(function (itemWrap) {
      //     const item = itemWrap.querySelector(".parallax-item");
      //     itemWrap.addEventListener("mousemove", function (e) {
      //         const mouseX = e.clientX;
      //         const mouseY = e.clientY;
      //         const rect = itemWrap.getBoundingClientRect();
      //         const offsetX = rect.left + rect.width / 2;
      //         const offsetY = rect.top + rect.height / 2;
      //         const deltaX = mouseX - offsetX;
      //         const deltaY = mouseY - offsetY;
      //         const percentX = deltaX / (itemWrap.clientWidth / 2);
      //         const percentY = deltaY / (itemWrap.clientHeight / 2);

      //         TweenMax.to(item, 0.5, {
      //             x: calcValue(percentX, 1, -1, 20, -20),
      //             y: calcValue(percentY, 1, -1, 20, -20),
      //             rotationX: calcValue(percentY, 1, -1, 5, -5),
      //             rotationY: calcValue(percentX, 1, -1, -5, 5),
      //             ease: Power1.easeOut
      //         });
      //     });

      //     itemWrap.addEventListener("mouseleave", function (e) {
      //         TweenMax.to(item, 0.5, {
      //             x: 0,
      //             y: 0,
      //             rotationX: 0,
      //             rotationY: 0,
      //             ease: Power1.easeOut
      //         });
      //     });
      // });
    }
  }

  //  onMouseMove(e: MouseEvent, item: HTMLElement, wrapper: HTMLElement) {
  //   const mouseX = e.clientX;
  //   const mouseY = e.clientY;
  //   const rect = wrapper.getBoundingClientRect();
  //   const offsetX = rect.left + rect.width / 2;
  //   const offsetY = rect.top + rect.height / 2;
  //   const deltaX = mouseX - offsetX;
  //   const deltaY = mouseY - offsetY;
  //   const percentX = deltaX / (wrapper.clientWidth / 2);
  //   const percentY = deltaY / (wrapper.clientHeight / 2);

  //   gsap.to(item, {
  //     duration: 0.5,
  //     x: this.calcValue(percentX, 1, -1, 20, -20),
  //     y: this.calcValue(percentY, 1, -1, 20, -20),
  //     rotationX: this.calcValue(percentY, 1, -1, 5, -5),
  //     rotationY: this.calcValue(percentX, 1, -1, -5, 5),
  //     ease: 'power1.out'
  //   });
  // }

  //  onMouseLeave(item: HTMLElement) {
  //   gsap.to(item, {
  //     duration: 0.5,
  //     x: 0,
  //     y: 0,
  //     rotationX: 0,
  //     rotationY: 0,
  //     ease: 'power1.out'
  //   });
  // }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    const rect = this.wrapper.getBoundingClientRect();
    const offsetX = rect.left + rect.width / 2;
    const offsetY = rect.top + rect.height / 2;
    const deltaX = mouseX - offsetX;
    const deltaY = mouseY - offsetY;
    const percentX = deltaX / (this.wrapper.clientWidth / 2);
    const percentY = deltaY / (this.wrapper.clientHeight / 2);

    gsap.to(this.item, {
      duration: 0.5,
      x: this.calcValue(percentX, 1, -1, 20, -20),
      y: this.calcValue(percentY, 1, -1, 20, -20),
      rotationX: this.calcValue(percentY, 1, -1, 5, -5),
      rotationY: this.calcValue(percentX, 1, -1, -5, 5),
      ease: 'power1.out',
    });
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    gsap.to(this.item, {
      duration: 0.5,
      x: 0,
      y: 0,
      rotationX: 0,
      rotationY: 0,
      ease: 'power1.out',
    });
  }

  calcValue(
    value: number,
    inputMax: number,
    inputMin: number,
    outputMax: number,
    outputMin: number
  ): number {
    const percent = (value - inputMin) / (inputMax - inputMin);
    return percent * (outputMax - outputMin) + outputMin;
  }
}

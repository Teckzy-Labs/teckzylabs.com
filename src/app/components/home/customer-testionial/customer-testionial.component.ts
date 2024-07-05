import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { TextOpacityDirective } from '../../../directives/text-opacity.directive';

@Component({
  selector: 'app-customer-testionial',
  standalone: true,
  imports: [
    CommonModule,
    TextOpacityDirective
  ],
  templateUrl: './customer-testionial.component.html',
  styleUrl: './customer-testionial.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomerTestionialComponent {
  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID)
    private platformId: any,
    private gsapAnimationsService: GsapAnimationsService
  ) {}
  
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
    }
  }
  
  ngAfterViewInit(): void {
    this.setupScrollAnimations();
  }
  
  setupScrollAnimations(): void {
    if (isPlatformBrowser(this.platformId)) {
      // this.gsapAnimationsService.
      this.gsapAnimationsService.textFadeAnimation();
      this.gsapAnimationsService.scrollMoveRightAnimation();
    }
  }
 }

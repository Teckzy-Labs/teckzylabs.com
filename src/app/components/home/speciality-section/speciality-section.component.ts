import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { TextOpacityDirective } from '../../../directives/text-opacity.directive';

@Component({
  selector: 'app-speciality-section',
  standalone: true,
  imports: [
    CommonModule,
    TextOpacityDirective
  ],
  templateUrl: './speciality-section.component.html',
  styleUrl: './speciality-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpecialitySectionComponent { 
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
    }
  }
}

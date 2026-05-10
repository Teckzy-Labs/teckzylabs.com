import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { TextOpacityDirective } from '../../../directives/text-opacity.directive';
import { ParallexItemDirective } from '../../../directives/parallex-item.directive';
import { TextUpDirective } from '../../../directives/text-up.directive.ts.directive';

@Component({
  selector: 'app-service-section',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ParallexItemDirective,
    TextOpacityDirective,
    TextUpDirective
  ],
  templateUrl: './service-section.component.html',
  styleUrl: './service-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceSectionComponent { 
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
      this.gsapAnimationsService.textUpAnimation();
    }
  }
}

import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { TextOpacityDirective } from '../../../directives/text-opacity.directive';

@Component({
  selector: 'app-news-section',
  standalone: true,
  imports: [
    CommonModule,
    TextOpacityDirective
  ],
  templateUrl: './news-section.component.html',
  styleUrl: './news-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsSectionComponent {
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
      this.gsapAnimationsService.scrollMoveLeftAnimation();
    }
  }
 }

import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { ParallexItemDirective } from '../../../directives/parallex-item.directive';
import { TextOpacityDirective } from '../../../directives/text-opacity.directive';
import { ParallexImageDirective } from '../../../directives/parallex-image.directive';

@Component({
  selector: 'app-selected-project',
  standalone: true,
  imports: [
    CommonModule,
    ParallexItemDirective,
    TextOpacityDirective,
    ParallexImageDirective
  ],
  templateUrl: './selected-project.component.html',
  styleUrl: './selected-project.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectedProjectComponent { 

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

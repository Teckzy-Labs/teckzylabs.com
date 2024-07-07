import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { ParallexItemDirective } from '../../../directives/parallex-item.directive';
import { TextUpDirective } from '../../../directives/text-up.directive.ts.directive';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { ParallexImageDirective } from '../../../directives/parallex-image.directive';

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [CommonModule, ParallexItemDirective, TextUpDirective,ParallexImageDirective],
  templateUrl: './faq-section.component.html',
  styleUrl: './faq-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqSectionComponent {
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
      this.gsapAnimationsService.textUpAnimation();
    }
  }
}

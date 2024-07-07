import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { TextOpacityDirective } from '../../../directives/text-opacity.directive';
import { ParallexItemDirective } from '../../../directives/parallex-item.directive';

@Component({
  selector: 'app-our-team',
  standalone: true,
  imports: [
    CommonModule,
    TextOpacityDirective,
    ParallexItemDirective
  ],
  templateUrl: './our-team.component.html',
  styleUrl: './our-team.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OurTeamComponent {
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

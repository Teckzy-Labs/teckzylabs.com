import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { ScrollReduceBorderRadiusDirective } from '../../../directives/reduce-br.directive';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { TextOpacityDirective } from '../../../directives/text-opacity.directive';

@Component({
  selector: 'app-recent-work',
  standalone: true,
  imports: [CommonModule, ScrollReduceBorderRadiusDirective,TextOpacityDirective],
  templateUrl: './recent-work.component.html',
  styleUrl: './recent-work.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecentWorkComponent {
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
      this.gsapAnimationsService.textFadeAnimation();
    }
  }
}
// Dependenton

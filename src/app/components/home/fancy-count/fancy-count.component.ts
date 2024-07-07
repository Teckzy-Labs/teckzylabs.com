import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { TextUpDirective } from '../../../directives/text-up.directive.ts.directive';

@Component({
  selector: 'app-fancy-count',
  standalone: true,
  imports: [CommonModule,TextUpDirective],
  templateUrl: './fancy-count.component.html',
  styleUrl: './fancy-count.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FancyCountComponent {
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
      this.gsapAnimationsService.countUpAnimation()
      this.gsapAnimationsService.textUpAnimation();
    }
  }
}

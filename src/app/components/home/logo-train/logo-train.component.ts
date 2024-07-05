import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';

@Component({
  selector: 'app-logo-train',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './logo-train.component.html',
  styleUrl: './logo-train.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogoTrainComponent {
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
      this.gsapAnimationsService.scrollMoveLeft2Animation();
      this.gsapAnimationsService.scrollMoveRight2Animation();

    }
  }
}

import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  OnInit,
  PLATFORM_ID,
  afterNextRender,
} from '@angular/core';
import { HorizontalBarComponent } from '../horizontal-bar/horizontal-bar.component';
import { gsap as g2 } from 'gsap';

import { CustomEase } from 'gsap/CustomEase';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from 'gsap/Observer';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Draggable } from 'gsap/Draggable';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { EaselPlugin } from 'gsap/EaselPlugin';
import { PixiPlugin } from 'gsap/PixiPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { GsapAnimationsService } from '../../../animations/gsap.animation.service';
import { ParallexItemDirective } from '../../../directives/parallex-item.directive';
import { ScrollReduceBorderRadiusDirective } from '../../../directives/reduce-br.directive';

g2.registerPlugin(
  ScrollTrigger,
  Observer,
  ScrollToPlugin,
  Draggable,
  MotionPathPlugin,
  EaselPlugin,
  PixiPlugin,
  TextPlugin,
  CustomEase
);
@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule, HorizontalBarComponent, ScrollReduceBorderRadiusDirective, ParallexItemDirective],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.scss',
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BannerComponent implements AfterViewInit, OnInit {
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
      this.gsapAnimationsService.scrollZoomInAnimation();
      this.gsapAnimationsService.scrollZoomOutAnimation();
      this.gsapAnimationsService.scrollRotateAnimation();
      // this.gsapAnimationsService.move
      this.gsapAnimationsService.scrollMoveUpAnimation();
      this.gsapAnimationsService.reduceBorderAnimation()
    }
  }
}

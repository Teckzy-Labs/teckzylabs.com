import { AfterViewInit, Component, Inject, PLATFORM_ID, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { PreloaderComponent } from './components/preloader/preloader.component';
import { BannerComponent } from './components/home/banner/banner.component';
import { GsapAnimationsService } from './animations/gsap.animation.service';
import { isPlatformBrowser } from '@angular/common';
import { HomeAniationService } from './animations/home-v1/home-animation.service';
import { JscdService } from './utils/jscd.service';
import { ServiceSectionComponent } from './components/home/service-section/service-section.component';
import { LogoTrainComponent } from './components/home/logo-train/logo-train.component';
import { RecentWorkComponent } from './components/home/recent-work/recent-work.component';
import { FancyCountComponent } from './components/home/fancy-count/fancy-count.component';
import { SelectedProjectComponent } from './components/home/selected-project/selected-project.component';
import { FaqSectionComponent } from './components/home/faq-section/faq-section.component';
import { CustomerTestionialComponent } from './components/home/customer-testionial/customer-testionial.component';
import { OurTeamComponent } from './components/home/our-team/our-team.component';
import { NewsSectionComponent } from './components/home/news-section/news-section.component';
import { SpecialitySectionComponent } from './components/home/speciality-section/speciality-section.component';
import { ScrollToTopComponent } from './components/scroll-to-top/scroll-to-top.component';
import { GSAPGlobalAnimationService } from './animations/gsap-global.animation.service';
import { WindowRefService } from './components/services/window.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    PreloaderComponent,
    BannerComponent,
    HeaderComponent,
    FooterComponent,
    ServiceSectionComponent,
    LogoTrainComponent,
    RecentWorkComponent,
    FancyCountComponent,
    SelectedProjectComponent,
    FaqSectionComponent,
    CustomerTestionialComponent,
    OurTeamComponent,
    NewsSectionComponent,
    SpecialitySectionComponent,
    ScrollToTopComponent
  ],
  providers:[WindowRefService],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent implements AfterViewInit {
  title = 'teckzyLab_web';
  constructor(
    private gsapAnimationService: GsapAnimationsService,
    @Inject(PLATFORM_ID)
    private platformId: any,
    private gsapAnimationsService: GsapAnimationsService,
    private gsapGlobalAnimationService:GSAPGlobalAnimationService,
    private gsapHomeAnimation: HomeAniationService,
    private jscd: JscdService

  ) {}
  ngAfterViewInit(): void {

    this.setupScrollAnimations();
  }
  
  setupScrollAnimations(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.gsapAnimationService.pageTrasitionAnimation()
      this.gsapHomeAnimation.registerAllHomev1Animations()
      this.gsapGlobalAnimationService.horizontalRailAnimation()
      this.jscd.onResize();
    }
  }
}

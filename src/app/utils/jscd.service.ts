import { AfterViewInit, HostListener, Injectable, OnInit } from '@angular/core';
import { fromEvent, Observable, Subscription } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JscdService implements AfterViewInit {

  mobileRE =
    /(android|bb\d+|meego).+mobile|armv7l|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series[46]0|samsungbrowser.*mobile|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i;
  notMobileRE = /CrOS/;

  tabletRE = /android|ipad|playbook|silk/i;

  resizeObservable$!: Observable<Event>;
  resizeSubscription$!: Subscription;

  constructor() {}
  ngAfterViewInit(): void {
    throw new Error('Method not implemented.');
  }
  ngOnInit(): void {}


  
  onResize() {
   let  isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Nokia|Opera Mini/i.test(
      navigator.userAgent
    )
      ? true
      : false;
    this.resizeObservable$ = fromEvent(window, 'resize');
    // this.resizeSubscription$ = this.resizeObservable$.subscribe((evt) => {
    //   console.log('event: ', evt);
    // });this.
    
    return {isMobile}
  }

  ngOnDestroy() {
    // this.resizeSubscription$.unsubscribe();
  }
}

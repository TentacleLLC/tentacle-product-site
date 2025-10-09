import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'risk-pillars',
  templateUrl: './risk-pillars.component.html',
  styleUrls: ['./risk-pillars.component.scss']
})
export class RiskPillarsComponent {

  constructor(private ngZone: NgZone) { }


}

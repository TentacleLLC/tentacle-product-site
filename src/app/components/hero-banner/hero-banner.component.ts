import { Component, Input } from '@angular/core';
import { IconNames } from '../../constants';

@Component({
  selector: 'hero-banner',
  templateUrl: './hero-banner.component.html',
  styleUrls: ['./hero-banner.component.scss']
})

export class HeroBannerComponent {
  @Input() iconName: IconNames = null;
  @Input() heading: string = null;
  @Input() subtitle: string = null;

  constructor() { }

// export class HeroBannerComponent implements OnInit {

//   @Input() img: string;
//   @Input() title: string;
//   @Input() subTitle: string;

//   constructor() { }

//   ngOnInit(): void {
//   }


}

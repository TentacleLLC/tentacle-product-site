import { Component, Input, OnInit } from '@angular/core';

import { IconNames } from 'src/assets/icons';

@Component({
  selector: 'content-card',
  templateUrl: './content-card.component.html',
  styleUrls: ['./content-card.component.scss']
})
export class ContentCardComponent implements OnInit {
  @Input() showDarkVariant: boolean = false;
  @Input() iconName: IconNames = null;
  @Input() title: string = null;
  @Input() body: string = null;
  @Input() height: string = null;

  constructor() {}

  ngOnInit(): void {}

  getCustomHeight(): {} {
    return this.height ? {'min-height': `${this.height}px`} : {};
  } 
}

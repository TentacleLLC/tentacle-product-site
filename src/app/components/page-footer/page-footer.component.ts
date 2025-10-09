import { Component, OnInit } from '@angular/core';

import {
  FooterContentRoutes,
} from 'src/app/routes/RouteConfig';
import { IconNames } from 'src/app/constants';

@Component({
  selector: 'page-footer',
  templateUrl: './page-footer.component.html',
  styleUrls: ['./page-footer.component.scss']
})
export class PageFooter implements OnInit {
  contentRoutes = FooterContentRoutes
  logoIcon = IconNames.LOGO_TEXT;
  copyrightText = 'Tentacle, LLC';
  currentYear: string;

  constructor() {}

  ngOnInit(): void {
    const date = new Date();
    this.currentYear = date.getFullYear().toString();
  }
}

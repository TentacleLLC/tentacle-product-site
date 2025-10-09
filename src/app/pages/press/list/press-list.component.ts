import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/services';
import { IconNames } from 'src/assets/icons';
import { Releases } from '../../../../assets/press/releases';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-press-list',
  templateUrl: './press-list.component.html',
  styleUrls: ['./press-list.component.scss']
})
export class PressListComponent implements OnInit {
  heroBanner: any = {
    iconName: IconNames.MIC,
    heading: 'Tentacle Press',
    subtitle: 'View Articles and Press Releases for Tentacle'
  };

  articles: any = Releases;
  selectedCategory: any;

  constructor(private seoService: SeoService) {}

  ngDoCheck() {
    if (this.selectedCategory === 'undefined') {
      this.selectedCategory = null;
    }
  }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.PRESS);
  }
}

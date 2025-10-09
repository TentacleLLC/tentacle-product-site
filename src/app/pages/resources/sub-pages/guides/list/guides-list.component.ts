import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/services';
import { IconNames } from 'src/assets/icons';
import { Guides } from '../../../../../../assets/guides/guides';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-guides-list',
  templateUrl: './guides-list.component.html',
  styleUrls: ['./guides-list.component.scss']
})
export class GuidesListComponent implements OnInit {
  heroBanner: any = {
    iconName: IconNames.FOLDER,
    heading: 'InfoSec Guides',
    subtitle: 'Articles that explore various Information Security topics.'
  };

  guides: any = Guides;
  selectedCategory: any;

  constructor(private seoService: SeoService) {}

  ngDoCheck() {
    if (this.selectedCategory === 'undefined') {
      this.selectedCategory = null;
    }
  }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.GUIDES);
  }
}

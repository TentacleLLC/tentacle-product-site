import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-risk',
  templateUrl: './risk.component.html',
  styleUrls: ['./risk.component.scss']
})
export class RiskComponent implements OnInit {

  constructor(
    public seoService: SeoService,
  ) { }

  infoStripText: string = 'Standard Assessments and Risk Ratings feature controls from the following Frameworks:';

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.RISK_EVALUATION);
  }

}

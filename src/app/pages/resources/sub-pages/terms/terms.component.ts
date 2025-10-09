import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/services';
import { TermsAndDefs } from '../../../../../assets/resources/TermsAndDefs';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-terms',
  templateUrl: './terms.component.html',
  styleUrls: ['./terms.component.scss']
})
export class TermsAndDefComponent implements OnInit {

  termsData = TermsAndDefs;

  constructor(
    private seoService: SeoService
  ) { }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.TERMS_AND_DEFS);
    const alphaTerms = TermsAndDefs.sort((a, b) => a.term.localeCompare(b.term));
  }

}

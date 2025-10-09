import { Component, OnInit } from '@angular/core';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { SeoService } from 'src/app/services';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {

  constructor(public seoService : SeoService) { }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.CONTACT);
  }

}

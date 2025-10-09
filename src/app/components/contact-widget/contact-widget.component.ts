import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { GoogleAnalyticsService } from 'src/app/services';
import { Location } from '@angular/common';

@Component({
  selector: 'contact-widget',
  templateUrl: './contact-widget.component.html',
  styleUrls: ['./contact-widget.component.scss'],
})
export class ContactWidgetComponent implements OnInit {
  showForm: boolean = false;

  name: string;
  email: string;
  question: string;
  formValid: boolean;
  formSubmitted: boolean = false;
  showContactWidget: boolean = true;
  isOrganic: boolean = false;
  key = '6LfxEWsfAAAAADQZlUQoPUTuBAW0VKMqNejTMTF8';

  constructor(
    private httpClient: HttpClient,
    public googleAnalyticsService: GoogleAnalyticsService,
    public location: Location
  ) {}

  ngOnInit(): void {
    var url = this.location.path();
    if (url.includes('landing')) {
      this.showContactWidget = false;
    }
    if (url.includes('surveys')) {
      this.showContactWidget = false;
    }
  }

  onClickShowContactForm() {
    this.showForm = true;
    this.isOrganic = false;
    this.googleAnalyticsService.eventEmitter(
      'global-events',
      'submit-a-question-icon-clicked-v1',
      'production-v2',
      1
    );
  }

  onClickCloseContactForm() {
    this.showForm = false;
    this.name = null;
    this.email = null;
    this.question = null;
    this.formSubmitted = false;
    this.isOrganic = false;
  }

  human(captchaResponse: string) {
    if (captchaResponse != null) {
      this.isOrganic = true;
    }
  }

  postQuestionData() {
    const questionData = new FormData();

    questionData.append('name', this.name);
    questionData.append('email', this.email);
    questionData.append('question', this.question);

    setTimeout(() => {
      this.onClickCloseContactForm();
    }, 3000);

    return this.httpClient
      .post('https://hooks.zapier.com/hooks/catch/7976241/b2jqvny', questionData)
      .subscribe((data) => {
        this.formSubmitted = true;
      });
  }
}

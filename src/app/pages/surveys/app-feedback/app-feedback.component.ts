import { Component, HostListener, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

import { SeoService, CookieService, GoogleAnalyticsService } from 'src/app/services';
import { CookieTypes } from 'src/app/constants';
import { RadioButtonItem } from './components/radio-button/radio-button.component';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-app-feedback',
  templateUrl: './app-feedback.component.html',
  styleUrls: ['./app-feedback.component.scss']
})
export class AppFeedbackComponent implements OnInit {

  lottie: AnimationOptions = {
    path: '/assets/lottie/success-animation.json',
  };

  formSubmitted: boolean = false;
  formPreviouslySubmitted: boolean = false;

  selectedGiftCard: string;
  surveyStarted = false;
  surveyHalfComplete = false;
  progressWidth = 0;
  question = 0;

  //QUESTIONS
  q1Label = "Business Use Case"
  q1Text = "What is the top challenge you are hoping to solve through Tentacle?";
  q1Response: string;
  q1Notes: string;
  q1Items: RadioButtonItem[] = [
    { name: 'Consolidating and organizing your existing information', value: 'Consolidating and organizing your existing information' },
    { name: 'Improving the quality of your information security program', value: 'Improving the quality of your information security program' },
    { name: 'Enhancing your ability to share your information internally', value: 'Enhancing your ability to share your information internally' },
    { name: 'Conducting 3rd party assessments ', value: 'Conducting 3rd party assessments' },
    { name: 'Responding to 3rd party assessments', value: 'Responding to 3rd party assessments' },
    { name: 'Other', value: 'Other' }
  ];

  q2Label = "Solving Your Use Case"
  q2Text = "Will Tentacle play a role in solving your top challenge?";
  q2Response: string;
  q2Notes: string;
  q2ContactOptIn: string;
  q2Items: RadioButtonItem[] = [
    { name: 'Yes', value: 'Yes' },
    { name: 'No', value: 'No' },
    { name: 'Not Sure Yet', value: 'Not Sure Yet' }
  ];

  q3Label = "Using Tentacle"
  q3Text = "Which of the following best describes how you expect to use Tentacle? ";
  q3Response: string;
  q3Notes: string;
  q3Items: RadioButtonItem[] = [
    { name: 'Plan to fully integrate into my organization’s InfoSec program.', value: 'Plan to fully integrate into my organization’s InfoSec program.' },
    { name: 'Will continue to use the app in the near-term.', value: 'Will continue to use the app in the near-term.' },
    { name: 'Have signed up and about to get started.', value: 'Have signed up and about to get started.' },
    { name: 'Still trying to figure out if Tentacle will address our needs.', value: 'Still trying to figure out if Tentacle will address our needs.' },
    { name: 'Don’t plan to utilize.', value: 'Don’t plan to utilize.' }
  ];

  q4Label = "Registering Your Account"
  q4Text = "Please rate your Tentacle registration experience from 1 to 5.";
  q4Response: string;
  q4Notes: string;
  q4Items: RadioButtonItem[] = [
    { name: '1 - Slow and confusing', value: '1' },
    { name: '2 - Slow but informative', value: '2' },
    { name: '3 - Good overall', value: '3' },
    { name: '4 - Moved right along', value: '4' },
    { name: '5 - Surprisingly quick', value: '5' },
  ];

  q5Label = "First Impressions"
  q5Text = "Please rate your first impression of the Tentacle application on a scale of 1 to 5.";
  q5Response: string;
  q5Notes: string;
  q5Items: RadioButtonItem[] = [
    { name: '1 - Not for me. Wrong tool for my needs.', value: '1' },
    { name: '2 - Confusing. Below expectations.', value: '2' },
    { name: '3 - Met expectations.', value: '3' },
    { name: '4 - Very positive.', value: '4' },
    { name: '5 - Far exceeded expectations.', value: '5' },
  ];

  q6Label = "Tentacle Content"
  q6Text = "Tentacle includes Questions derived from thousands of security controls from many of the leading industry security frameworks, along with topical Collections, Definitions, and other content designed to help improve your organization’s InfoSec program. How helpful is this content on a scale of 1 to 5 ?";
  q6Response: string;
  q6Notes: string;
  q6Items: RadioButtonItem[] = [
    { name: '1 - Not acceptable.', value: '1' },
    { name: '2 - Below expectations.', value: '2' },
    { name: '3 - Met expectations.', value: '3' },
    { name: '4 - Exceeded expectations.', value: '4' },
    { name: '5 - Far exceeded expectations.', value: '5' },
  ];

  q7Label = "Pricing & Subscription"
  q7Text = "Which of the following best describes your feelings regarding our pricing and subscription tiers?";
  q7Response: string;
  q7Notes: string;
  q7Items: RadioButtonItem[] = [
    { name: 'Great price for the value.', value: 'Great price for the value.' },
    { name: 'Fair price for the value.', value: 'Fair price for the value.' },
    { name: 'Expensive – yet worth the price.', value: 'Expensive – yet worth the price.' },
    { name: 'Too expensive. Not worth the price.', value: 'Too expensive. Not worth the price.' },
    { name: 'I haven’t looked at the pricing.', value: 'I haven’t looked at the pricing.' },
    { name: 'I plan to only use the Free Tier.', value: 'I plan to only use the Free Tier.' },
  ];

  q8Label = "It's All About Connections"
  q8Text = "How many external organizations (partners, vendors, etc.) do you expect to connect with through Tentacle over the next year?";
  q8Response: string;
  q8Notes: string;
  q8Items: RadioButtonItem[] = [
    { name: '0-25', value: '0-25' },
    { name: '25-50', value: '25-50' },
    { name: '50-100', value: '50-100' },
    { name: '100-500', value: '100-500' },
    { name: '500-1,000', value: '500-1,000' },
    { name: '1,000+', value: '1,000+' },
  ];

  q9Label = "Rate your interest level in this FUTURE concept"
  q9Text = "We’re working on a feature that will help users track their operational day-to-day InfoSec tasks (e.g., code reviews, periodic scans, access control reviews) and map these tasks to their Question responses.  What is your level of interest in this feature?";
  q9Response: string;
  q9Notes: string;
  q9Items: RadioButtonItem[] = [
    { name: 'Not interested', value: 'Not interested' },
    { name: 'Interested', value: 'Interested' },
    { name: 'Very interested', value: 'Very interested' },
  ];

  q10Label = "Rate your interest level in this FUTURE concept"
  q10Text = "We’re working on a feature that will allow users to directly connect with their auditor and/or external security consultant to facilitate a smoother certification and verification process. What is your level of interest in this feature?";
  q10Response: string;
  q10Notes: string;
  q10Items: RadioButtonItem[] = [
    { name: 'Not interested', value: 'Not interested' },
    { name: 'Interested', value: 'Interested' },
    { name: 'Very interested', value: 'Very interested' },
  ];

  q11Label = "Rate your interest level in this FUTURE concept"
  q11Text = "We’re wrapping up a new feature that will provide users with a real-time Risk Assessment Score that captures the overall state of their InfoSec program and may be shared with others. What is your level of interest in this feature?";
  q11Response: string;
  q11Notes: string;
  q11Items: RadioButtonItem[] = [
    { name: 'Not interested', value: 'Not interested' },
    { name: 'Interested', value: 'Interested' },
    { name: 'Very interested', value: 'Very interested' },
  ];

  q12Label = "Growth Areas"
  q12Text = "Which of the following areas is most important to you?";
  q12Response: string;
  q12Notes: string;
  q12Items: RadioButtonItem[] = [
    { name: 'Content expansion', value: 'Content expansion' },
    { name: 'APIs & integrations', value: 'APIs & integrations' },
    { name: 'Reporting and scoring metrics', value: 'Reporting and scoring metrics' },
    { name: 'Tracking of operational program metrics or tasks', value: 'Tracking of operational program metrics or tasks' },
    { name: 'Other', value: 'Other' }
  ];

  q13Label = "Final Thoughts"
  q13Text = "We can’t thank you enough for sharing your time and insights. We have designed Tentacle with an earnest desire to help organizations of all sizes improve their InfoSec security postures. And the best way for us to improve our application is to listen to our users. Please provide us with any additional feedback you may have. Nothing is off limits!";
  q13Response: string;

  q14Label = "The Easy Questions"
  q14Text = "How did you discover Tentacle?";
  q14Response: string;
  q14Notes: string;
  q14Items: RadioButtonItem[] = [
    { name: 'Search Engine (e.g., Google)', value: 'Search Engine (e.g., Google)' },
    { name: 'LinkedIn', value: 'LinkedIn' },
    { name: 'YouTube', value: 'YouTube' },
    { name: 'Press or news article', value: 'Press or news article' },
    { name: 'Recommendation', value: 'Recommendation' },
    { name: 'Received a Tentacle Connection request from a partner', value: 'Received a Tentacle Connection request from a partner' },
    { name: 'Other', value: 'Other' },
  ];

  q15Label = "Almost there.."
  q15Text = "Would you recommend Tentacle to other organizations seeking to improve their InfoSec programs?";
  q15Response: string;
  q15Notes: string;
  q15Items: RadioButtonItem[] = [
    { name: 'Too early to tell', value: 'Too early to tell' },
    { name: 'Not likely', value: 'Not likely' },
    { name: 'Somewhat likely', value: 'Somewhat likely' },
    { name: 'Very likely', value: 'Very likely' },
    { name: '100% - Definitely!', value: '100% - Definitely!' },
  ];

  q16Label = "Where do when send your gift?"
  q16Text = "Please provide a shipping address to receive your free gift card and\n t-shirt. Rest assured, we won’t fill your mailbox with anything else.";
  addressOne: string;
  addressTwo: string = '';
  city: string;
  state: string;
  postalCode: string;
  tShirtSize: string;


  firstName: string;
  lastName: string;
  email: string
  companyName: string;

  formValid: boolean;

  constructor(
    private httpClient: HttpClient,
    private activatedRoute: ActivatedRoute,
    private seoService: SeoService,
    private cookieService: CookieService,
    public googleAnalyticsService : GoogleAnalyticsService
  ) { }

  @HostListener('window:beforeunload', ['$event'])
  WindowBeforeUnload(event: any) {
    event.preventDefault();
    if (this.surveyStarted && !this.formSubmitted) {
      event.returnValue = 'You are about to exit the Survey';
    }
  }

  ngOnInit(): void {
    this.companyName = this.activatedRoute.snapshot.queryParamMap.get('org');
    if (this.companyName && this.companyName.length == 0) {
      this.companyName = null;
    }
    this.firstName = this.activatedRoute.snapshot.queryParamMap.get('first');
    this.lastName = this.activatedRoute.snapshot.queryParamMap.get('last');
    this.email = this.activatedRoute.snapshot.queryParamMap.get('user');
    this.seoService.setMetadata(RouteMetadata.APP_FEEDBACK);
    this.formPreviouslySubmitted = this.cookieService.isCookieStored(CookieTypes.FEEDBACK);
  }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
  }

  scrollToAdjustedTop(innerWidth) {
    if (innerWidth < 780) {
      window.scrollTo(0, 0);
    }
    else if (innerWidth < 1440) {
      window.scrollTo(0, 90);
    } else {
      window.scrollTo(0,0);
    }
  }

  onClickQuestionBack() {
    this.question = (this.question - 1)
    this.progressWidth = (this.question * 6.25);
  }

  onSelectGiftCard(card) {
    this.selectedGiftCard = card;
  }

  onClickSurveyStart() {
    this.surveyStarted = true;
    this.question = 1;
    this.progressWidth = 5;
    this.scrollToAdjustedTop(window.innerWidth);
    this.googleAnalyticsService.eventEmitter('survey-events', 'rewards-survey-started-v1', 'production-v2', 1);
  }

  onClickResponse(q) {
    this.question = q + 1;
    this.progressWidth = (this.question * 6.25);
    this.scrollToAdjustedTop(window.innerWidth);
    if (this.q8Response != null && !this.surveyHalfComplete) {
      this.googleAnalyticsService.eventEmitter('survey-events', 'rewards-survey-half-complete-v1', 'production-v2', 1);
      this.surveyHalfComplete = true;
    }
  }

  onClickCompleteSurvey() {
    this.scrollToAdjustedTop(window.innerWidth);
    this.googleAnalyticsService.eventEmitter('survey-events', 'rewards-survey-completed-v1', 'production-v2', 1);

    const feedbackData = new FormData();
    feedbackData.append('companyName', this.companyName);
    feedbackData.append('shipTo', this.firstName + ' ' + this.lastName);
    feedbackData.append('email', this.email);
    feedbackData.append('giftCard', this.selectedGiftCard);
    feedbackData.append('q1', this.q1Text);
    feedbackData.append('a1', this.q1Response);
    feedbackData.append('n1', this.q1Notes);
    feedbackData.append('q2', this.q2Text);
    feedbackData.append('a2', this.q2Response);
    feedbackData.append('n2', this.q2Notes);
    feedbackData.append('c2', this.q2ContactOptIn);
    feedbackData.append('q3', this.q3Text);
    feedbackData.append('a3', this.q3Response);
    feedbackData.append('n3', this.q3Notes);
    feedbackData.append('q4', this.q4Text);
    feedbackData.append('a4', this.q4Response);
    feedbackData.append('n4', this.q4Notes);
    feedbackData.append('q5', this.q5Text);
    feedbackData.append('a5', this.q5Response);
    feedbackData.append('n5', this.q5Notes);
    feedbackData.append('q6', this.q6Text);
    feedbackData.append('a6', this.q6Response);
    feedbackData.append('n6', this.q6Notes);
    feedbackData.append('q7', this.q7Text);
    feedbackData.append('a7', this.q7Response);
    feedbackData.append('n7', this.q7Notes);
    feedbackData.append('q8', this.q8Text);
    feedbackData.append('a8', this.q8Response);
    feedbackData.append('n8', this.q8Notes);
    feedbackData.append('q9', this.q9Text);
    feedbackData.append('a9', this.q9Response);
    feedbackData.append('n9', this.q9Notes);
    feedbackData.append('q10', this.q10Text);
    feedbackData.append('a10', this.q10Response);
    feedbackData.append('n10', this.q10Notes);
    feedbackData.append('q11', this.q11Text);
    feedbackData.append('a11', this.q11Response);
    feedbackData.append('n11', this.q11Notes);
    feedbackData.append('q12', this.q12Text);
    feedbackData.append('a12', this.q12Response);
    feedbackData.append('n12', this.q12Notes);
    feedbackData.append('q13', this.q13Text);
    feedbackData.append('a13', this.q13Response);
    feedbackData.append('q14', this.q14Text);
    feedbackData.append('a14', this.q14Response);
    feedbackData.append('n14', this.q14Notes);
    feedbackData.append('q15', this.q15Text);
    feedbackData.append('a15', this.q15Response);
    feedbackData.append('n15', this.q15Notes);
    feedbackData.append(
      'shipToAddress',
      this.addressOne +
      ' ' +
      this.addressTwo +
      ', ' +
      this.city +
      ', ' +
      this.state +
      ', ' +
      this.postalCode
    );
    feedbackData.append('tShirtSize', this.tShirtSize);

    return this.httpClient
      .post('https://hooks.zapier.com/hooks/catch/7976241/bd2wpyt/', feedbackData)
      .subscribe((data) => {
        this.formSubmitted = true;
        this.cookieService.setCookie(CookieTypes.FEEDBACK, 30);
      });
  }

}

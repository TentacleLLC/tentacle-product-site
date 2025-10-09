import { Component } from '@angular/core';

@Component({
  selector: 'testimonial-strip',
  templateUrl: './testimonial-strip.component.html',
  styleUrls: ['./testimonial-strip.component.scss'],
})
export class TestimonialStrip {
  quote = `"Tentacle is solving a core problem in our industry – capturing and communicating
    information about security posture. Rather than spending countless hours filling out and emailing custom spreadsheets,
    Tentacle is revolutionizing how security assessments are performed. Tentacle is doing for information security what the common application did for college admissions."`;
  authorDetails = {
    name: 'Peter Troost',
    role: 'Managing Director',
    company: 'PSG Equity',
  };
  psgLogo = '../../../assets/logos/testimonials/psg.png';

  constructor() {}
}

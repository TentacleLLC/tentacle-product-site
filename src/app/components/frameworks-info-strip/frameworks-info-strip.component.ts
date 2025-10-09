import { Component, Input } from '@angular/core';

@Component({
  selector: 'frameworks-info-strip',
  templateUrl: './frameworks-info-strip.component.html',
  styleUrls: ['./frameworks-info-strip.component.scss']
})
export class FrameworksInfoStrip {
  @Input() headerText: string = null;
  constructor() { }

  frameworkRows = [
    [
      {
        alt: 'GITC Logo',
        iconPath: '../../../assets/logos/frameworks/imgIconFrameworkGITC.svg',
      },
      {
        alt: 'CIS Logo',
        iconPath: '../../../assets/logos/frameworks/imgIconFrameworkCIS.svg',
      },
      {
        alt: 'PCI Logo',
        iconPath: '../../../assets/logos/frameworks/imgIconFrameworkPCI.svg',
      },
      {
        alt: 'NIST Logo',
        iconPath: '../../../assets/logos/frameworks/imgIconFrameworkNIST.svg',
      },
    ],
    [
      {
        alt: 'GDPR Logo',
        iconPath: '../../../assets/logos/frameworks/imgIconFrameworkGDPR.svg',
      },
      {
        alt: 'ISO Logo',
        iconPath: '../../../assets/logos/frameworks/imgIconFrameworkISO.svg',
      },
      {
        alt: 'CSF Logo',
        iconPath: '../../../assets/logos/frameworks/framework-logo-csf.svg',
        width: '140px',
      },
      {
        alt: 'HIPAA Logo',
        iconPath: '../../../assets/logos/frameworks/framework-logo-hippa.svg',
        width: '115px',
      },
      {
        alt: 'SOC 2 Logo',
        iconPath: '../../../assets/logos/frameworks/soc2-gray.svg',
        width: '115px',
      },
    ]
  ];
}

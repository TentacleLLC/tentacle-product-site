import { Component, Input } from '@angular/core';
import { ButtonVariants } from '../../constants';

@Component({
  selector: 'tentacle-button',
  templateUrl: './tentacle-button.component.html',
  styleUrls: ['./tentacle-button.component.scss']
})
export class TentacleButtonComponent {
  @Input() text: string = null;
  @Input() type: string = null;
  @Input() link: string = null;
  @Input() method: string = null;
  @Input() variant: ButtonVariants = ButtonVariants.STANDARD;

  buttonMethod: string = this.method;

  constructor() {}


  getButtonClass(): string {
    switch (this.variant) {
      case ButtonVariants.STANDARD:
        return 'standard-button';
      case ButtonVariants.ALT_LAVENDER:
        return 'alt-lavender';
      case ButtonVariants.ALT_GREEN:
        return 'alt-green';
    }
  }
}

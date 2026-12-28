import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

import { WhyUs } from '../../../core/domain/why-us.domain';

@Component({
  selector: 'app-card-whyus',
  imports: [],
  templateUrl: './card-whyus.component.html',
  styleUrl: './card-whyus.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class CardWhyusComponent {
  @Input() whyus?: WhyUs;
}

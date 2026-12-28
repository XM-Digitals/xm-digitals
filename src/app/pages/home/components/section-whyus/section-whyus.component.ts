import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

import { CardWhyusComponent } from '../../../../shared/components/card-whyus/card-whyus.component';
import { GetWhyUs } from '../../../../core/domain/why-us.domain';

@Component({
  selector: 'app-section-whyus',
  imports: [CardWhyusComponent],
  templateUrl: './section-whyus.component.html',
  styleUrl: './section-whyus.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class SectionWhyusComponent {
  @Input() getWhyUs?: GetWhyUs;
}

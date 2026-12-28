import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

import { CardServiceComponent } from '../../../../shared/components/card-service/card-service.component';
import { GetService } from '../../../../core/domain/service.domain';

@Component({
  selector: 'app-section-service',
  imports: [CardServiceComponent],
  templateUrl: './section-service.component.html',
  styleUrl: './section-service.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  encapsulation: ViewEncapsulation.None
})
export class SectionServiceComponent {
  @Input() getService?: GetService;
}

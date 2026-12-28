import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CdnImageDirective } from '../../../../shared/directive/cdn-image.directive';
import { GetInsight } from '../../../../core/domain/insight.domain';

@Component({
  selector: 'app-section-usecase',
  imports: [RouterLink, CdnImageDirective],
  templateUrl: './section-usecase.component.html',
  styleUrl: './section-usecase.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class SectionUsecaseComponent {
  @Input() getInsight?: GetInsight;
}

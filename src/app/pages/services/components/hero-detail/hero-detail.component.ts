import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

import { CdnImageDirective } from '../../../../shared/directive/cdn-image.directive';
import { DetailService } from '../../../../core/domain/service.domain';

@Component({
  selector: 'app-hero-detail',
  imports: [CdnImageDirective],
  templateUrl: './hero-detail.component.html',
  styleUrl: './hero-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class HeroDetailComponent {
  @Input() detailService?: DetailService;
}

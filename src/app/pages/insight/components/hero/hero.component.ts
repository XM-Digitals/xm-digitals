import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { DatePipe } from '@angular/common';

import { CdnImageDirective } from '../../../../shared/directive/cdn-image.directive';
import { Insight } from '../../../../core/domain/insight.domain';

@Component({
  selector: 'app-hero',
  imports: [DatePipe, CdnImageDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class HeroComponent {
  @Input() insight?: Insight;
}

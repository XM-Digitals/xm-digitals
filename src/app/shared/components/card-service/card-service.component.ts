import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Service } from '../../../core/domain/service.domain';

@Component({
  selector: 'app-card-service',
  imports: [RouterLink],
  templateUrl: './card-service.component.html',
  styleUrl: './card-service.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class CardServiceComponent {
  @Input() service?: Service;
}

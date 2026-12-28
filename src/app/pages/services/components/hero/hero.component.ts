import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

import { Service } from '../../../../core/domain/service.domain';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class HeroComponent {
  @Input() service?: Service;

  isXmCreative(): boolean {
    return this.service?.slug === 'xm-creative';
  }

  isXmTech(): boolean {
    return this.service?.slug === 'xm-tech';
  }

  isXmAi(): boolean {
    return this.service?.slug === 'xm-ai';
  }

  isXmGrowth(): boolean {
    return this.service?.slug === 'xm-growth';
  }
  
}
import { Component, Input, ViewEncapsulation } from '@angular/core';

import { CdnImageDirective } from '../../../../shared/directive/cdn-image.directive';
import { DetailProject } from '../../../../core/domain/project.domain';

@Component({
  selector: 'app-hero-detail',
  imports: [CdnImageDirective],
  templateUrl: './hero-detail.component.html',
  styleUrl: './hero-detail.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class HeroDetailComponent {
  @Input() detailProject?: DetailProject;
}

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { UseCase } from '../base/base.usecase';
import { SitemapGroup } from '../domain/sitemap.domain';
import { SitemapRepository } from '../repository/sitemap.repository';

@Injectable({
  providedIn: 'root',
})
export class GetSitemapUseCase implements UseCase<SitemapGroup[]> {
  constructor(private readonly repository: SitemapRepository) {}

  execute(): Observable<SitemapGroup[]> {
    return this.repository.getSitemap();
  }
}
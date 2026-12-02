import { Observable } from 'rxjs';
import { SitemapGroup } from '../domain/sitemap.domain';

export abstract class SitemapRepository {
  abstract getSitemap(): Observable<SitemapGroup[]>;
}
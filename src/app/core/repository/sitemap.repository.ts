import { Observable } from 'rxjs';
import { SitemapGroup } from '../model/sitemap.model';

export abstract class SitemapRepository {
  abstract getSitemap(): Observable<SitemapGroup[]>;
}
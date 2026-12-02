import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { SitemapRepository } from '../../../core/repository/sitemap.repository';
import { SitemapGroup } from '../../../core/domain/sitemap.domain';
import { HttpSitemapRepositoryMapper } from './http-sitemap-repository.mapper';

@Injectable({
  providedIn: 'root',
})
export class HttpSitemapRepository extends SitemapRepository {
  private readonly sitemapUrl = 'https://xmdigitals.com/sitemap.xml';
  private readonly mapper = new HttpSitemapRepositoryMapper();

  constructor(private readonly http: HttpClient) {
    super();
  }

  override getSitemap(): Observable<SitemapGroup[]> {
    const headers = new HttpHeaders({
      Accept: 'application/xml, text/xml;q=0.9, */*;q=0.8',
    });

    return this.http
      .get(this.sitemapUrl, { headers, responseType: 'text' })
      .pipe(
        map((xmlText) => {
          if (!xmlText || !xmlText.trim()) {
            throw new Error('Sitemap XML response is empty.');
          }
          return this.mapper.mapData(xmlText);
        }),
        catchError((err: unknown) => {
          const message =
            err instanceof Error ? err.message : 'Unable to load sitemap XML.';
          return throwError(() => new Error(message));
        })
      );
  }
}
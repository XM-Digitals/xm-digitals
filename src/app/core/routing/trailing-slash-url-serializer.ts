import { Injectable } from '@angular/core';
import { DefaultUrlSerializer, UrlTree } from '@angular/router';

/**
 * Menambahkan trailing slash pada URL halaman non-root agar URL di address bar,
 * routerLink, canonical, sitemap.xml, dan JSON-LD selalu sama.
 * Query string dan fragment tetap dipertahankan.
 */
@Injectable({ providedIn: 'root' })
export class TrailingSlashUrlSerializer extends DefaultUrlSerializer {
  override serialize(tree: UrlTree): string {
    const url = super.serialize(tree);
    const suffixIndex = url.search(/[?#]/);
    const pathname = suffixIndex === -1 ? url : url.slice(0, suffixIndex);
    const suffix = suffixIndex === -1 ? '' : url.slice(suffixIndex);

    if (!pathname || pathname === '/' || pathname.endsWith('/')) {
      return url;
    }

    return `${pathname}/${suffix}`;
  }
}

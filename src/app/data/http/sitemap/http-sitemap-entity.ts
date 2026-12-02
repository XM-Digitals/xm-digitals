import { SitemapGroup } from '../../../core/domain/sitemap.domain';

export interface HttpSitemapEntity {
  status: {
    code: number;
    message: string;
  };
  data: SitemapGroup[];
}
import { SitemapGroup } from '../../../core/model/sitemap.model';

export interface HttpSitemapEntity {
  status: {
    code: number;
    message: string;
  };
  data: SitemapGroup[];
}
import { Directive, Input, OnChanges, HostBinding } from '@angular/core';
import { environment } from '../../../environments/environment';

@Directive({
  selector: 'img[appCdnImage]',
  standalone: true,
})
export class CdnImageDirective implements OnChanges {
  @Input({ required: true }) appCdnImage!: string; // Contoh: 'insight/anti-rea.webp'
  @Input() imgWidth?: number;
  @Input() imgHeight?: number;
  @Input() imgQuality?: number;
  @Input() imgFit?: 'scale-down' | 'contain' | 'cover' | 'crop' | 'pad';

  @HostBinding('attr.src') resolvedSrc: string | null = null;

  ngOnChanges(): void {
    if (!this.appCdnImage) return;

    // Pastikan path diawali '/'
    const cleanPath = this.appCdnImage.startsWith('/')
      ? this.appCdnImage
      : `/${this.appCdnImage}`;

    const baseUrl = environment.imageCdnBaseUrl;

    // Jika di lokal (useImageTransform = false), kembalikan '/insight/anti-rea.webp'
    if (!environment.useImageTransform) {
      this.resolvedSrc = `${baseUrl}${cleanPath}`;
      return;
    }

    // Jika di production, rakit URL '/cdn-image/insight/anti-rea.webp?w=...&q=...'
    const params = new URLSearchParams();
    if (this.imgWidth) params.set('w', String(this.imgWidth));
    if (this.imgHeight) params.set('h', String(this.imgHeight));
    if (this.imgQuality) params.set('q', String(this.imgQuality));
    if (this.imgFit) params.set('fit', this.imgFit);

    const queryString = params.toString();
    this.resolvedSrc = `${baseUrl}${cleanPath}${queryString ? `?${queryString}` : ''}`;
  }
}
import { Component, OnInit, ViewEncapsulation, ChangeDetectionStrategy, signal } from '@angular/core';

import { SeoService } from '../../../../shared/services/seo.service';
import {
  buildPageSchema,
  SITE_EMAIL,
  SITE_ORGANIZATION_ID,
  toPageUrl,
} from '../../../../shared/services/seo-schema';

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact-us',
  imports: [],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None
})
export class ContactUsComponent implements OnInit {
  readonly phoneDisplay = '+62 818 0660 3068';
  readonly phoneHref = 'tel:+6281806603068';
  readonly whatsappUrl = 'https://wa.me/6281806603068?text=Hello%20XM%20Digitals';
  readonly email = SITE_EMAIL;
  readonly emailHref = `mailto:${SITE_EMAIL}?subject=Project%20Inquiry%20for%20XM%20Digitals`;

  readonly submitStatus = signal<SubmitStatus>('idle');
  readonly submitMessage = signal('');
  private lastSubmitAt = 0;

  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    const pagePath = '/contact-us/';
    const pageTitle = 'Contact XM Digitals | Jakarta Digital Agency';
    const pageDesc =
      'Contact XM Digitals for web & app development, SEO, digital growth, and AI automation. Reach us by WhatsApp, email, or visit our Jakarta office.';

    const schemaData = buildPageSchema({
      path: pagePath,
      name: pageTitle,
      description: pageDesc,
      type: 'ContactPage',
      includeLocalBusiness: true,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact Us', path: pagePath },
      ],
      pageOverrides: {
        mainEntity: { '@id': SITE_ORGANIZATION_ID },
      },
    });

    this.seo.update({
      title: pageTitle,
      description: pageDesc,
      url: toPageUrl(pagePath),
      schema: schemaData
    });
  }

  async onSubmit(event: Event): Promise<void> {
    event.preventDefault();

    const form = event.target as HTMLFormElement | null;
    if (!form) return;
    if (this.submitStatus() === 'sending') return;
    if (!form.reportValidity()) return;

    const now = Date.now();
    if (now - this.lastSubmitAt < 30000) {
      this.submitStatus.set('error');
      this.submitMessage.set('Please wait a moment before sending another message.');
      return;
    }

    const formData = new FormData(form);
    const honey = String(formData.get('_honey') || '').trim();
    if (honey) {
      this.lastSubmitAt = Date.now();
      this.submitStatus.set('success');
      this.submitMessage.set('Thank you! Your message has been sent. We will get back to you within one business day.');
      form.reset();
      return;
    }

    const name = String(formData.get('fullName') || '').trim().slice(0, 100);
    const email = String(formData.get('email') || '').trim().slice(0, 254);
    const message = String(formData.get('message') || '').trim().slice(0, 3000);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message || !emailPattern.test(email)) {
      this.submitStatus.set('error');
      this.submitMessage.set('Please check your details and try again.');
      return;
    }

    this.submitStatus.set('sending');
    this.submitMessage.set('');

    const payload = {
      name,
      email,
      message,
      _subject: 'New Contact Form Submission - XM Digitals',
      _template: 'table',
      _captcha: 'false',
      _replyto: email,
    };

    try {
      const response = await fetch('https://formsubmit.co/ajax/hello@xmdigitals.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      this.lastSubmitAt = Date.now();
      this.submitStatus.set('success');
      this.submitMessage.set('Thank you! Your message has been sent. We will get back to you within one business day.');
      form.reset();
    } catch {
      this.submitStatus.set('error');
      this.submitMessage.set('Sorry, something went wrong. Please try again or email us directly at hello@xmdigitals.com.');
    }
  }
}

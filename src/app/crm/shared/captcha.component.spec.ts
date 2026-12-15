import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { CaptchaComponent, captchaEnabled } from './captcha.component';
import { CRM_CONFIG } from '../crm.config';

describe('CaptchaComponent', () => {
  it.skipIf(captchaEnabled())('sem site key configurada não renderiza nem carrega o script', async () => {
    expect(CRM_CONFIG.turnstileSiteKey).toBe('');
    const fixture = TestBed.createComponent(CaptchaComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.crm-captcha')).toBeNull();
    expect(document.querySelector('script[src*="challenges.cloudflare.com"]')).toBeNull();
  });
});

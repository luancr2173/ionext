import {
  ChangeDetectionStrategy, Component, ElementRef, OnDestroy, PLATFORM_ID, afterNextRender, inject, input, output, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CRM_CONFIG } from '../crm.config';

interface TurnstileApi {
  render(el: HTMLElement, opts: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
}
declare global {
  interface Window { turnstile?: TurnstileApi }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile')));
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error('turnstile'));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

/** true quando o CAPTCHA está configurado (site key preenchida em crm.config.ts). */
export const captchaEnabled = (): boolean => !!CRM_CONFIG.turnstileSiteKey;

/**
 * CAPTCHA Cloudflare Turnstile. Emite o token (ou '' quando expira/falha).
 * Sem site key configurada não renderiza nada.
 */
@Component({
  selector: 'crm-captcha',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (enabled) { <div #box class="crm-captcha"></div> }`,
  styles: [':host { display: block; } .crm-captcha { min-height: 65px; display: flex; justify-content: center; }'],
})
export class CaptchaComponent implements OnDestroy {
  readonly action = input<string>('');
  readonly token = output<string>();
  readonly failed = output<void>();

  protected readonly enabled = captchaEnabled();
  private readonly box = viewChild<ElementRef<HTMLElement>>('box');
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private widgetId: string | null = null;
  private api: TurnstileApi | null = null;

  constructor() {
    afterNextRender(() => {
      if (!this.enabled || !this.isBrowser) return;
      loadTurnstile()
        .then((api) => {
          const el = this.box()?.nativeElement;
          if (!el) return;
          this.api = api;
          this.widgetId = api.render(el, {
            sitekey: CRM_CONFIG.turnstileSiteKey,
            action: this.action() || undefined,
            language: 'pt-br',
            callback: (t: string) => this.token.emit(t),
            'expired-callback': () => this.token.emit(''),
            'error-callback': () => {
              this.token.emit('');
              this.failed.emit();
            },
          });
        })
        .catch(() => this.failed.emit());
    });
  }

  /** O token vale para uma única tentativa: chame depois de cada envio. */
  reset(): void {
    if (this.api && this.widgetId) this.api.reset(this.widgetId);
    this.token.emit('');
  }

  ngOnDestroy(): void {
    if (this.api && this.widgetId) this.api.remove(this.widgetId);
  }
}

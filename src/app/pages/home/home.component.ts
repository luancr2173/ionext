import {
  Component,
  ChangeDetectionStrategy,
  inject,
  effect,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  PLATFORM_ID,
  NgZone,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroComponent } from '../../features/hero/hero.component';
import { ManifestoComponent } from '../../features/manifesto/manifesto.component';
import { WhatsappMockupComponent } from '../../features/hero/whatsapp-mockup/whatsapp-mockup.component';
import { SITE_CONFIG, WHATSAPP_MESSAGES, whatsappUrl } from '../../core/config/site.config';
import { ContactService } from '../../core/services/contact.service';
import { MotionService } from '../../core/services/motion.service';
import { SmoothScrollService, motionRuntimeAvailable } from '../../core/services/smooth-scroll.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, ManifestoComponent, WhatsappMockupComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- 1. Hero imersivo com o funil 3D -->
    <app-hero />

    <!-- 2. Letreiro de integrações (reage à velocidade do scroll) -->
    <section class="marquee" aria-label="Integrações">
      <p class="mono-label marquee-label">{{ home.marqueeLabel }}</p>
      <div class="marquee-viewport">
        <div class="marquee-track" data-marquee>
          @for (copy of [0, 1]; track copy) {
            <div class="marquee-group" [attr.aria-hidden]="copy === 1 ? 'true' : null">
              @for (item of home.marquee; track item; let odd = $odd) {
                <span class="marquee-item" [class.is-outline]="odd">{{ item }}</span>
                <span class="marquee-sep" aria-hidden="true">✦</span>
              }
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 3. Manifesto (palavras acendem com o scroll) -->
    <app-manifesto />

    <!-- 4. Serviços: lista numerada, cada um com seu WhatsApp -->
    <section id="servicos" class="services section-wrapper" aria-labelledby="servicos-title">
      <div class="container">
        <header class="sec-head">
          <p class="mono-label sec-index">(01) — O que fazemos</p>
          <h2 class="sec-title" id="servicos-title" data-split>
            <span class="split-line"><span class="split-word">Comece</span>&ngsp;<span class="split-word serif-em">por aqui.</span></span>
          </h2>
          <p class="sec-sub">{{ productsConfig.subtitle }} Implantação em semanas, não em meses.</p>
        </header>

        <ol class="svc-list">
          @for (product of productsConfig.items; track product.id; let idx = $index) {
            <li class="svc-row" data-row>
              <span class="mono-label svc-num">0{{ idx + 1 }}</span>
              <h3 class="svc-name">{{ product.name }}</h3>
              <div class="svc-body">
                <p class="svc-highlight">{{ product.highlight }}</p>
                <p class="svc-desc">{{ product.subtitle }}</p>
              </div>
              <a
                class="svc-cta"
                [href]="quoteUrls[product.id]"
                target="_blank"
                rel="noopener noreferrer"
                [attr.aria-label]="'Pedir orçamento de ' + product.name + ' pelo WhatsApp'"
              >
                <span>Orçamento</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </li>
          }
        </ol>

        <a routerLink="/servicos" class="text-link">
          <span>Ver todos os serviços e projetos sob medida</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <!-- 5. Demonstração do Neo -->
    <section id="neo" class="neo section-wrapper" aria-labelledby="neo-title">
      <div class="container neo-grid">
        <div class="neo-copy">
          <p class="mono-label sec-index">(02) — {{ home.neo.label }}</p>
          <h2 class="sec-title" id="neo-title" data-split>
            <span class="split-line"><span class="split-word">{{ home.neo.titleLead }}</span>&ngsp;<span class="split-word serif-em accent">{{ home.neo.titleEm }}</span></span>&ngsp;
            <span class="split-line"><span class="split-word">{{ home.neo.titleTail }}</span></span>
          </h2>
          <p class="sec-sub">{{ home.neo.text }}</p>
          <ul class="neo-bullets">
            @for (b of home.neo.bullets; track b; let i = $index) {
              <li data-row><span class="mono-label">0{{ i + 1 }}</span>{{ b }}</li>
            }
          </ul>
          <a class="btn btn--solid" [href]="neoUrl" target="_blank" rel="noopener noreferrer">
            <span>{{ home.neo.cta }}</span>
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
        <div class="neo-device">
          <div class="neo-halo" aria-hidden="true"></div>
          <app-whatsapp-mockup />

          <!-- Ficha que o Neo monta enquanto conversa: o funil acontecendo em miniatura -->
          <aside class="neo-lead" aria-label="Ficha do contato gerada pelo Neo (demonstração)">
            <header class="neo-lead-head">
              <p class="mono-label">{{ home.neo.lead.title }}</p>
              <span class="neo-lead-done" data-lead-done>
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2 5 8.6 9.5 3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                {{ home.neo.lead.done }}
              </span>
            </header>
            <ol class="neo-lead-steps">
              @for (step of home.neo.lead.steps; track step; let i = $index) {
                <li class="neo-lead-step" [attr.data-lead-step]="i"><span class="neo-lead-dot" aria-hidden="true"></span>{{ step }}</li>
              }
            </ol>
            <dl class="neo-lead-fields">
              @for (f of home.neo.lead.fields; track f.label; let i = $index) {
                <div class="neo-lead-field" [attr.data-lead-field]="i">
                  <dt class="mono-label">{{ f.label }}</dt>
                  <dd>{{ f.value }}</dd>
                </div>
              }
            </dl>
            <p class="neo-lead-note">{{ home.neo.lead.note }}</p>
          </aside>
        </div>
      </div>
    </section>

    <!-- 6. Processo com progresso no scroll -->
    <section id="como-funciona" class="process section-wrapper" aria-labelledby="processo-title" data-process>
      <div class="container">
        <header class="sec-head sec-head--split">
          <div>
            <p class="mono-label sec-index">(03) — Metodologia</p>
            <h2 class="sec-title" id="processo-title" data-split>
              <span class="split-line"><span class="split-word">Do</span>&ngsp;<span class="split-word">diagnóstico</span></span>&ngsp;
              <span class="split-line"><span class="split-word">à</span>&ngsp;<span class="split-word">operação</span>&ngsp;<span class="split-word serif-em">em</span>&ngsp;<span class="split-word serif-em">3</span>&ngsp;<span class="split-word serif-em">semanas.</span></span>
            </h2>
          </div>
          <p class="sec-sub">{{ processConfig.subtitle }}</p>
        </header>

        <div class="proc-track" aria-hidden="true"><span class="proc-progress" data-progress></span></div>

        <ol class="proc-steps">
          @for (step of processConfig.steps; track step.number) {
            <li class="proc-step" data-row>
              <div class="proc-top">
                <span class="proc-num">{{ step.number }}</span>
                <span class="mono-label proc-when">{{ step.duration }}</span>
              </div>
              <h3 class="proc-title">{{ step.title }}</h3>
              <p class="proc-summary">{{ step.summary }}</p>
              <p class="mono-label proc-deliverable">Entrega: {{ step.deliverable }}</p>
            </li>
          }
        </ol>

        <a routerLink="/processo" class="text-link">
          <span>Conheça o processo completo</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <!-- 7. CTA final -->
    <section class="final-cta" aria-labelledby="final-title">
      <div class="container">
        <p class="mono-label sec-index">(04) — Próximo passo</p>
        <h2 class="final-title" id="final-title" data-split>
          <span class="split-line"><span class="split-word">{{ home.finalCta.lead }}</span></span>&ngsp;
          <span class="split-line"><span class="split-word serif-em accent">{{ home.finalCta.em }}</span>&ngsp;<span class="split-word">{{ home.finalCta.tail }}</span></span>
        </h2>
        <div class="final-bottom">
          <p class="sec-sub">{{ home.finalCta.text }}</p>
          <div class="final-actions">
            <a class="btn btn--solid btn--xl" [href]="finalUrl" target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
                <path d="M16 3.2a12.3 12.3 0 0 0-10.5 18.7L4 27.9l6.2-1.6A12.3 12.3 0 1 0 16 3.2Zm0 22.3c-1.9 0-3.8-.5-5.4-1.6l-.4-.2-3.7 1 1-3.6-.3-.4a10 10 0 1 1 8.8 4.8Zm5.5-7.5c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.7 5.8 5.1c.8.3 1.4.5 1.9.6.8.3 1.5.2 2.1.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4s-.3-.2-.6-.4Z" />
              </svg>
              <span>{{ home.finalCta.cta }}</span>
            </a>
            <a routerLink="/planos" class="btn btn--ghost btn--xl">{{ home.finalCta.secondary }}</a>
          </div>
        </div>
        <ul class="final-meta">
          @for (m of home.finalCta.meta; track m) {
            <li class="mono-label">{{ m }}</li>
          }
        </ul>
      </div>
    </section>
  `,
  styleUrl: './home.component.scss',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  protected readonly productsConfig = SITE_CONFIG.entryProducts;
  protected readonly processConfig = SITE_CONFIG.process;
  protected readonly home = SITE_CONFIG.home;
  protected readonly neoUrl = whatsappUrl(WHATSAPP_MESSAGES.neoDemo);
  protected readonly finalUrl = whatsappUrl(WHATSAPP_MESSAGES.finalCta);
  protected readonly quoteUrls: Record<string, string>;

  private readonly contactService = inject(ContactService);
  private readonly motion = inject(MotionService);
  private readonly smoothScroll = inject(SmoothScrollService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);

  private ctx?: gsap.Context;
  private neoMM?: gsap.MatchMedia;
  private marqueeTick?: (time: number, delta: number) => void;
  private viewReady = false;

  constructor() {
    this.quoteUrls = Object.fromEntries(
      this.productsConfig.items.map((p) => [
        p.id,
        this.contactService.getServiceQuoteWhatsAppUrl({
          name: p.name,
          subtitle: p.subtitle,
          description: p.description,
          highlight: p.highlight,
          id: p.id,
        }),
      ]),
    );

    effect(() => {
      const enabled = this.motion.animationsEnabled();
      if (this.viewReady) this.setupMotion(enabled);
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.viewReady = true;
    this.setupMotion(this.motion.animationsEnabled());
  }

  /**
   * Todas as animações de scroll da home. Desativar = revert(): cada elemento volta
   * ao estado natural (visível), sem nada escondido esperando o GSAP.
   */
  private setupMotion(enabled: boolean): void {
    this.teardown();
    if (!enabled || !motionRuntimeAvailable()) return;

    const root = this.host.nativeElement as HTMLElement;

    this.ngZone.runOutsideAngular(() => {
      this.ctx = gsap.context(() => {
        // títulos saindo da máscara, palavra a palavra
        root.querySelectorAll<HTMLElement>('[data-split]').forEach((title) => {
          gsap.from(title.querySelectorAll('.split-word'), {
            yPercent: 110,
            duration: 1.1,
            ease: 'expo.out',
            stagger: 0.06,
            scrollTrigger: { trigger: title, start: 'top 85%' },
          });
        });

        // linhas e itens entrando em sequência
        root.querySelectorAll<HTMLElement>('.svc-list, .neo-bullets, .proc-steps').forEach((list) => {
          gsap.from(list.querySelectorAll('[data-row]'), {
            y: 36,
            opacity: 0,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.08,
            scrollTrigger: { trigger: list, start: 'top 82%' },
          });
        });

        // barra de progresso do processo
        const process = root.querySelector('[data-process]');
        const progress = root.querySelector('[data-progress]');
        if (process && progress) {
          gsap.fromTo(
            progress,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: process, start: 'top 70%', end: 'bottom 70%', scrub: true },
            },
          );
        }
      }, root);

      this.setupNeoConversation(root);

      // letreiro: velocidade base + empurrão da velocidade do scroll
      const track = root.querySelector<HTMLElement>('[data-marquee]');
      if (track) {
        let x = 0;
        let boost = 0;
        this.marqueeTick = (_t, deltaMs) => {
          const dt = Math.min(deltaMs, 64) / 1000;
          boost = gsap.utils.interpolate(boost, this.smoothScroll.velocity * 0.9, 0.12);
          const half = track.scrollWidth / 2 || 1;
          x -= (60 + Math.abs(boost) * 22) * dt;
          if (x <= -half) x += half;
          track.style.transform = `translate3d(${x}px,0,0) skewX(${gsap.utils.clamp(-8, 8, -boost * 0.6)}deg)`;
        };
        gsap.ticker.add(this.marqueeTick);
      }
    });

    ScrollTrigger.refresh();
  }


  /**
   * Momento de apoio da home: a conversa do Neo avança com a rolagem e, ao lado,
   * a ficha do contato vai sendo preenchida (chegou → entendido → qualificado → registrado).
   * Desktop: a seção fica fixa enquanto a conversa acontece. Celular: sem fixar,
   * a conversa avança enquanto a seção atravessa a tela. Sem animações: tudo
   * visível desde o início (nada é revelado só por movimento).
   */
  private setupNeoConversation(root: HTMLElement): void {
    const section = root.querySelector<HTMLElement>('#neo');
    const mockup = root.querySelector<HTMLElement>('app-whatsapp-mockup');
    if (!section || !mockup) return;

    const messages = SITE_CONFIG.hero.neoChat.messages;
    this.neoMM = gsap.matchMedia();
    this.neoMM.add(
      { desktop: '(min-width: 1024px) and (min-height: 640px)', mobile: '(max-width: 1023.98px), (max-height: 639.98px)' },
      (ctx) => {
        const desktop = !!ctx.conditions?.['desktop'];
        mockup.classList.add('is-scrub');
        section.classList.add('is-live');

        const rows = (sel: string) => Array.from(section.querySelectorAll<HTMLElement>(sel));
        const hidden = { gridTemplateRows: '0fr', paddingTop: 0, autoAlpha: 0 };
        gsap.set(rows('[data-wa-row], [data-wa-typing]'), hidden);
        gsap.set(rows('[data-lead-field]'), { autoAlpha: 0, y: 10 });
        gsap.set(rows('[data-lead-done]'), { autoAlpha: 0, scale: 0.85 });

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.5 },
          scrollTrigger: desktop
            ? { trigger: section, start: 'top top', end: '+=170%', pin: true, scrub: 0.8, anticipatePin: 1 }
            : { trigger: section.querySelector('.neo-device') ?? mockup, start: 'top 75%', end: 'bottom 70%', scrub: 0.8 },
        });

        const show = (el: Element | null) => (el ? { gridTemplateRows: '1fr', paddingTop: 6, autoAlpha: 1 } : {});
        const field = (i: number) => tl.to(section.querySelector(`[data-lead-field="${i}"]`), { autoAlpha: 1, y: 0 }, '<0.1');

        messages.forEach((_msg, i) => {
          const row = section.querySelector(`[data-wa-row="${i}"]`);
          const typing = section.querySelector(`[data-wa-typing="${i}"]`);
          if (typing) {
            tl.to(typing, show(typing), i === 0 ? 0 : '+=0.2');
            tl.to(typing, { ...hidden, duration: 0.25 }, '+=0.35');
            tl.to(row, show(row), '<');
          } else {
            tl.to(row, show(row), '+=0.25');
          }
          // a ficha acompanha a conversa
          if (i < 3) tl.addLabel(`step${i}`, '<');
          if (i === 0) field(0);
          if (i === 1) field(1);
          if (i === messages.length - 1) field(2);
        });
        tl.addLabel('step3', '+=0.2');
        tl.to(section.querySelector('[data-lead-done]'), { autoAlpha: 1, scale: 1, ease: 'back.out(2)' }, 'step3');
        tl.to({}, { duration: 0.4 }); // respiro antes de soltar a seção

        // os passos dependem da direção: ao voltar a rolagem, apagam de novo
        tl.eventCallback('onUpdate', () => this.syncLeadSteps(section, tl));

        return () => {
          mockup.classList.remove('is-scrub');
          section.classList.remove('is-live');
          section.querySelectorAll('[data-lead-step]').forEach((s) => s.classList.remove('is-on'));
        };
      },
    );
  }

  /** Acende os passos da ficha conforme o progresso da timeline (funciona nos dois sentidos). */
  private syncLeadSteps(section: HTMLElement, tl: gsap.core.Timeline): void {
    const t = tl.time();
    // mantém a última mensagem à vista, como no app
    const area = section.querySelector<HTMLElement>('.wa-messages');
    if (area) area.scrollTop = area.scrollHeight;
    section.querySelectorAll<HTMLElement>('[data-lead-step]').forEach((el, i) => {
      const at = tl.labels[`step${i}`];
      el.classList.toggle('is-on', at !== undefined && t >= at);
    });
  }

  private teardown(): void {
    this.neoMM?.revert();
    this.neoMM = undefined;
    this.ctx?.revert();
    this.ctx = undefined;
    if (this.marqueeTick) {
      gsap.ticker.remove(this.marqueeTick);
      this.marqueeTick = undefined;
      const track = (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>('[data-marquee]');
      if (track) track.style.transform = '';
    }
  }

  ngOnDestroy(): void {
    this.teardown();
  }
}

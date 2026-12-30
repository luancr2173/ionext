import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { SITE_CONFIG, PlanItem, PlanTerm } from '../../core/config/site.config';
import { ContactService } from '../../core/services/contact.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { RevealDirective } from '../../core/directives/reveal.directive';

@Component({
  selector: 'app-plans',
  standalone: true,
  imports: [ButtonComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="plans-section section-bg-alt" aria-label="Planos e investimento">
      <div class="container plans-container">
        <!-- Section Header -->
        <header class="section-header" appReveal>
          <span class="mono-label section-label">(A) — {{ config.label }}</span>
          <h2 class="section-title">
            <span class="masked-title-inner">{{ config.title }}</span>
          </h2>
          <p class="section-subtitle">{{ config.subtitle }}</p>
        </header>

        <!-- Prazo: muda preço e fidelidade dos cartões -->
        <fieldset class="plan-terms" appReveal>
          <legend class="sr-only">Prazo do plano</legend>
          <div class="terms-options">
            @for (t of config.terms; track t.id) {
              <label class="term-option" [class.is-selected]="t.id === term().id">
                <input
                  type="radio"
                  name="plan-term"
                  [value]="t.id"
                  [checked]="t.id === term().id"
                  (change)="term.set(t)"
                />
                <span>{{ t.label }}</span>
              </label>
            }
          </div>
          <p class="terms-summary" aria-live="polite">{{ term().summary }}</p>
        </fieldset>

        <!-- Plans 3-Card Grid with subtle stair parallax on desktop -->
        <div class="plans-grid">
          @for (plan of plans(); track plan.id; let idx = $index) {
            <article
              class="plan-card"
              [class.is-featured]="plan.featured"
              appReveal
              [appRevealDelay]="idx * 120"
            >
              @if (plan.badge) {
                <div class="featured-badge">{{ plan.badge }}</div>
              }

              <div class="plan-header">
                <span class="plan-target">{{ plan.target }}</span>
                <h3 class="plan-name">{{ plan.name }}</h3>
                <p class="plan-description">{{ plan.description }}</p>
              </div>

              <!-- Preço -->
              <div class="plan-pricing-model">
                <span class="pricing-label">Investimento</span>
                <span class="pricing-value">{{ plan.price }}</span>
                @if (plan.priceNote) {
                  <span class="pricing-note">{{ plan.priceNote }}</span>
                }
              </div>

              <!-- Features Checklist -->
              <ul class="plan-features-list">
                @for (feat of plan.features; track feat) {
                  <li class="plan-feature-item">
                    <span class="feature-icon" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M2.5 7L5.5 10L11.5 4"
                          stroke="currentColor"
                          stroke-width="1.8"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{{ feat }}</span>
                  </li>
                }
              </ul>

              <!-- Card CTA Button -->
              <div class="plan-cta">
                <app-button
                  [variant]="plan.featured ? 'primary' : 'dark'"
                  size="md"
                  [label]="plan.ctaText"
                  [withArrow]="true"
                  href="#contato"
                  (clicked)="onPlanCtaClick($event, plan)"
                >
                  {{ plan.ctaText }}
                </app-button>
              </div>
            </article>
          }
        </div>

        <p class="plans-note">{{ config.note }}</p>
      </div>
    </section>
  `,
  styleUrl: './plans.component.scss',
})
export class PlansComponent {
  protected readonly config = SITE_CONFIG.plans;
  protected readonly term = signal<PlanTerm>(
    this.config.terms.find((t) => t.id === this.config.defaultTerm) ?? this.config.terms[0],
  );
  protected readonly plans = computed(() =>
    this.config.items.map((plan) => ({ ...plan, ...this.priceFor(plan, this.term()) })),
  );
  private readonly contactService = inject(ContactService);

  protected onPlanCtaClick(event: MouseEvent, plan: PlanItem): void {
    event.preventDefault();
    this.contactService.openServiceQuoteWhatsApp({
      name: plan.pricing ? `${plan.name} (${this.term().label.toLowerCase()})` : plan.name,
      subtitle: plan.description,
      description: plan.price ?? '',
      highlight: plan.target,
      id: plan.id,
    });
  }

  private priceFor(plan: PlanItem, t: PlanTerm): Pick<PlanItem, 'price' | 'priceNote'> {
    const brl = (value: number) => `R$ ${value.toLocaleString('pt-BR')}`;
    const free = t.freeMonth ? `Primeiro mês grátis. Depois, ${t.commitment}.` : 'Sem fidelidade.';
    if (plan.pricing === 'base') {
      return { price: `${brl(t.base)} por mês`, priceNote: free };
    }
    if (plan.pricing === 'services') {
      return {
        price: `${brl(t.base)} + ${brl(t.service)} por serviço`,
        priceNote: `Por mês. ${free} Ex.: com agendamento e follow-up, ${brl(t.base + 2 * t.service).replace(' ', '\u00a0')}.`,
      };
    }
    return { price: plan.price, priceNote: plan.priceNote };
  }
}

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { SITE_CONFIG } from '../../core/config/site.config';
import { ContactService } from '../../core/services/contact.service';
import { PlansComponent } from './plans.component';

describe('PlansComponent', () => {
  let fixture: ComponentFixture<PlansComponent>;
  let contactService: ContactService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlansComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PlansComponent);
    contactService = TestBed.inject(ContactService);
    fixture.detectChanges();
  });

  it('opens WhatsApp with the selected plan details for each plan CTA', () => {
    const openWhatsAppSpy = vi.spyOn(contactService, 'openServiceQuoteWhatsApp');
    const buttons = fixture.nativeElement.querySelectorAll(
      '.plan-cta app-button button, .plan-cta app-button a',
    ) as NodeListOf<HTMLButtonElement | HTMLAnchorElement>;

    expect(buttons).toHaveLength(SITE_CONFIG.plans.items.length);

    buttons.forEach((button, index) => button.click());

    expect(openWhatsAppSpy).toHaveBeenCalledTimes(SITE_CONFIG.plans.items.length);
    expect(openWhatsAppSpy.mock.calls.map(([c]) => [c.id, c.name, c.description])).toEqual([
      ['base', 'Agente base (semestral)', 'R$ 400 por mês'],
      ['base-servicos', 'Base + serviços (semestral)', 'R$ 400 + R$ 200 por serviço'],
      ['sites', 'Sites e landing pages', 'Site R$ 497 · Landing page R$ 297'],
    ]);
  });

  it('updates prices and commitment when the term changes', () => {
    const el = fixture.nativeElement as HTMLElement;
    const pick = (id: string) => {
      el.querySelector<HTMLInputElement>(`input[value="${id}"]`)!.click();
      fixture.detectChanges();
      return [...el.querySelectorAll('.plan-pricing-model')].map((n) => n.textContent);
    };

    const mensal = pick('mensal');
    expect(mensal[0]).toContain('R$ 460 por mês');
    expect(mensal[0]).toContain('Sem fidelidade');
    expect(mensal.join(' ')).not.toContain('grátis');
    expect(mensal[1]).toContain('R$\u00a0920');

    const anual = pick('anual');
    expect(anual[0]).toContain('R$ 360 por mês');
    expect(anual[0]).toContain('Primeiro mês grátis. Depois, fidelidade de 12 meses');
    expect(anual[1]).toContain('R$ 360 + R$ 180 por serviço');
    expect(anual[2]).toContain('Site R$ 497');
  });
});

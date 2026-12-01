import { Component, ChangeDetectionStrategy, inject, PLATFORM_ID, ElementRef, HostListener, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { MotionService } from '../../../core/services/motion.service';
import { IonextSymbolComponent } from '../../../shared/components/ionext-symbol/ionext-symbol.component';

/**
 * Conversa de demonstração do Neo.
 *
 * Todas as mensagens ficam no DOM desde o início (conteúdo completo sem JS e com
 * animações desativadas). Quem decide o ritmo é a home: com movimento ligado ela
 * põe a classe `is-scrub` no host e revela cada linha (`[data-wa-row]`) conforme
 * a rolagem — a conversa avança na velocidade de leitura de quem está olhando.
 * As bolhas de "digitando" (`[data-wa-typing]`) só aparecem nesse modo.
 */
@Component({
  selector: 'app-whatsapp-mockup',
  standalone: true,
  imports: [IonextSymbolComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wa-mockup" aria-hidden="true" [style.transform]="tiltTransform()">
      <div class="wa-header">
        <div class="wa-avatar">
          <ionext-symbol class="wa-avatar-icon" [size]="20" color="#ffffff" mode="icon" />
        </div>
        <div class="wa-header-info">
          <span class="wa-contact-name">{{ chatConfig.botName }}</span>
          <span class="wa-status">
            <span class="wa-status-dot"></span>
            {{ chatConfig.status }}
          </span>
        </div>
      </div>

      <div class="wa-messages">
        @for (msg of messages; track $index; let i = $index) {
          @if (msg.sender === 'neo') {
            <div class="wa-row wa-row--bot wa-row--typing" [attr.data-wa-typing]="i">
              <div class="wa-bubble wa-bubble--bot wa-typing-bubble">
                <div class="wa-typing-indicator">
                  <span class="wa-typing-dot"></span>
                  <span class="wa-typing-dot"></span>
                  <span class="wa-typing-dot"></span>
                </div>
              </div>
            </div>
          }
          <div
            class="wa-row"
            [class.wa-row--bot]="msg.sender === 'neo'"
            [class.wa-row--client]="msg.sender === 'client'"
            [attr.data-wa-row]="i"
          >
            <div class="wa-bubble" [class.wa-bubble--bot]="msg.sender === 'neo'" [class.wa-bubble--client]="msg.sender === 'client'">
              <p class="wa-bubble-text">{{ msg.text }}</p>
              @if (msg.time) {
                <span class="wa-bubble-time">{{ msg.time }}</span>
              }
            </div>
          </div>
        }
      </div>
    </div>

    <div class="sr-only">{{ chatConfig.botRole }} — conversa demonstrativa de qualificação de cliente</div>
  `,
  styleUrl: './whatsapp-mockup.component.scss',
})
export class WhatsappMockupComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly motionService = inject(MotionService);
  private readonly hostEl = inject(ElementRef<HTMLElement>);

  protected readonly chatConfig = SITE_CONFIG.hero.neoChat;
  protected readonly messages = SITE_CONFIG.hero.neoChat.messages;
  readonly tiltTransform = signal<string>('none');

  /** Inclinação 3D leve, só com ponteiro fino e animações ligadas. */
  @HostListener('mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId) || !this.motionService.animationsEnabled()) return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    const rect = this.hostEl.nativeElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    this.tiltTransform.set(`perspective(800px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg)`);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.tiltTransform() !== 'none') this.tiltTransform.set('perspective(800px) rotateX(0deg) rotateY(0deg)');
  }
}

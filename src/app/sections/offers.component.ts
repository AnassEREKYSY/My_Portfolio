import { Component, computed, inject } from '@angular/core';
import { TranslatePipe } from '../pipes/translate.pipe';
import { TranslationService } from '../services/translation.service';

@Component({
  selector: 'app-offers',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <section id="offres" class="wrap section">
      <p class="meta section-num">§ 03</p>
      <h2 class="h2 title">{{ 'offers.title' | translate }}</h2>
      <div class="row first">
        <h3>{{ 'offers.fixTitle' | translate }}</h3>
        <div>
          <p class="txt">{{ 'offers.fixText' | translate }}</p>
          <p class="caption">{{ 'offers.fixMeta' | translate }}</p>
        </div>
      </div>
      <div class="row">
        <h3>{{ 'offers.upTitle' | translate }}</h3>
        <div>
          <p class="txt">{{ 'offers.upText' | translate }}</p>
          <p class="caption">{{ 'offers.upMeta' | translate }}</p>
        </div>
      </div>
      <p class="not">{{ 'offers.notFor' | translate }}</p>
    </section>

    <section id="methode" class="wrap section">
      <p class="meta section-num">§ 04</p>
      <h2 class="h2 title">{{ 'rules.title' | translate }}</h2>
      <ol class="rules">
        @for (rule of rules(); track $index) {
          <li><span class="meta">{{ ($index + 1).toString().padStart(2, '0') }}</span><span>{{ rule }}</span></li>
        }
      </ol>
    </section>
  `,
  styles: [`
    .title { margin-bottom: 48px; }
    .row { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 32px; padding: 28px 0; border-top: 1px solid var(--rule); }
    .row.first { border-top-color: var(--ink); }
    h3 { font-size: 28px; line-height: 1.15; }
    .txt { margin: 0 0 12px; }
    .caption { margin: 0; font-size: 14px; }
    .not { margin: 0; padding: 18px 0; border-top: 1px solid var(--rule); font-size: 15px; color: var(--graphite); }
    .rules { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 64px; }
    .rules li { display: flex; gap: 20px; padding: 20px 0; border-top: 1px solid var(--rule); }
    .rules .meta { padding-top: 4px; }
    @media (max-width: 860px) { .row, .rules { grid-template-columns: 1fr; } .row { gap: 12px; } }
  `]
})
export class OffersComponent {
  private readonly i18n = inject(TranslationService);
  readonly rules = computed(() => {
    this.i18n.currentLanguage();
    return this.i18n.translateArray('rules.list');
  });
}

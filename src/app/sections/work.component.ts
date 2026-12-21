import { Component, inject } from '@angular/core';
import { TranslatePipe } from '../pipes/translate.pipe';
import { TranslationService } from '../services/translation.service';
import { JOBS } from '../data/registre';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <section id="parcours" class="wrap section">
      <p class="meta section-num">§ 02</p>
      <h2 class="h2 title">{{ 'work.title' | translate }}</h2>
      @for (job of jobs; track job.company; let first = $first) {
        <div class="row" [class.first]="first">
          <div>
            <p class="co">{{ job.company }}</p>
            <p class="meta">{{ job.meta[lang()] }}</p>
          </div>
          <p class="big">@for (part of split(job.headline[lang()]); track $index; let last = $last) {{{ part }}@if (!last) {<span class="arrow">→</span>}}</p>
          <p class="txt">{{ job.text[lang()] }}</p>
        </div>
      }
      <p class="before caption">{{ 'work.before' | translate }}</p>
    </section>
  `,
  styles: [`
    .title { margin-bottom: 48px; }
    .row { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 5fr) minmax(0, 4fr); gap: 32px; padding: 28px 0; border-top: 1px solid var(--rule); }
    .row.first { border-top-color: var(--ink); }
    .co { margin: 0 0 4px; font-weight: 600; }
    .meta { margin: 0; }
    .big { margin: 0; font-family: var(--display); font-size: 34px; line-height: 1.15; white-space: pre-line; }
    .arrow { color: var(--red); }
    .txt { margin: 0; color: var(--ink-2); font-size: 16px; }
    .before { margin: 0; padding: 18px 0; border-top: 1px solid var(--rule); font-size: 14px; }
    @media (max-width: 860px) { .row { grid-template-columns: 1fr; gap: 12px; } .big { font-size: 28px; } }
  `]
})
export class WorkComponent {
  readonly lang = inject(TranslationService).currentLanguage;
  readonly jobs = JOBS;

  split(text: string): string[] {
    return text.split('→');
  }
}

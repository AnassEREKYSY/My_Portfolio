import { Component, inject } from '@angular/core';
import { TranslatePipe } from '../pipes/translate.pipe';
import { TranslationService } from '../services/translation.service';
import { LEAD_APPS, MORE_APPS, OTHER_APPS, OTHER_STACK, LINKS } from '../data/registre';

@Component({
  selector: 'app-apps',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <section id="applis" class="wrap section">
      <div class="intro">
        <div>
          <p class="meta section-num">§ 01</p>
          <h2 class="h2">{{ 'apps.title' | translate }}</h2>
        </div>
        <p class="lead">{{ 'apps.intro' | translate }}</p>
      </div>

      <div class="scroll">
        <table class="reg">
          <thead>
            <tr class="meta">
              <th scope="col" class="c-n">{{ 'apps.colNum' | translate }}</th>
              <th scope="col" class="c-a">{{ 'apps.colApp' | translate }}</th>
              <th scope="col">{{ 'apps.colDoes' | translate }}</th>
              <th scope="col" class="c-s">{{ 'apps.colStack' | translate }}</th>
              <th scope="col" class="c-st">{{ 'apps.colStatus' | translate }}</th>
            </tr>
          </thead>
          <tbody>
            @for (app of lead; track app.name; let i = $index) {
              <tr>
                <td class="meta">{{ num(i) }}</td>
                <th scope="row" class="lead-name">{{ app.name }}</th>
                <td>{{ app.does[lang()] }}</td>
                <td class="stack">{{ app.stack }}</td>
                <td>
                  @if (app.url) {
                    <a class="stamp" [href]="app.url" target="_blank" rel="noopener">{{ 'apps.live' | translate }} ↗</a>
                  }
                </td>
              </tr>
              @if (app.figure; as f) {
                <tr class="fig-row">
                  <td></td>
                  <td colspan="4">
                    <figure>
                      <img class="fig" [src]="f.src" [alt]="f.alt[lang()]" [width]="f.width" [height]="f.height"
                        [style.max-width.px]="f.maxWidth ?? null" loading="lazy" decoding="async">
                      <figcaption class="caption">{{ f.caption[lang()] }}</figcaption>
                    </figure>
                  </td>
                </tr>
              }
            }
            @for (app of more; track app.name; let i = $index) {
              <tr>
                <td class="meta">{{ num(lead.length + i) }}</td>
                <th scope="row">{{ app.name }}</th>
                <td>{{ app.does[lang()] }}</td>
                <td class="stack">{{ app.stack }}</td>
                <td><a class="small-link" [href]="app.url" target="_blank" rel="noopener">{{ 'apps.liveShort' | translate }} ↗</a></td>
              </tr>
            }
            <tr>
              <td class="meta">{{ num(lead.length + more.length) }}</td>
              <th scope="row">{{ 'apps.others' | translate }}</th>
              <td class="muted">{{ others }}</td>
              <td class="stack">{{ otherStack }}</td>
              <td><a class="gh" [href]="links.github" target="_blank" rel="noopener">GitHub ↗</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
  styles: [`
    .intro { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px; align-items: end; margin-bottom: 48px; }
    .lead { margin: 0; color: var(--ink-2); max-width: 46ch; }
    .scroll { overflow-x: auto; }
    .reg { width: 100%; min-width: 760px; border-collapse: collapse; font-size: 16px; }
    .reg th, .reg td { padding: 18px 16px 18px 0; border-top: 1px solid var(--rule); vertical-align: top; text-align: left; }
    .reg thead th { border-top: 0; padding-bottom: 10px; font-weight: 500; }
    .reg tbody th { font-weight: 500; }
    .c-n { width: 48px; } .c-a { width: 160px; } .c-s { width: 240px; } .c-st { width: 140px; }
    .lead-name { font-family: var(--display); font-size: 26px; line-height: 1.1; }
    .stack { font-size: 14px; color: var(--graphite); }
    .muted { color: var(--ink-2); }
    .fig-row td { border-top: 0; padding-top: 0; padding-bottom: 28px; }
    figure { margin: 0; }
    figcaption { margin-top: 10px; }
    .small-link { font-size: 14px; color: var(--red); }
    .gh { font-size: 14px; }
    @media (max-width: 860px) {
      .intro { grid-template-columns: 1fr; gap: 20px; }
      .scroll { overflow: visible; }
      .reg { min-width: 0; }
      .reg thead { display: none; }
      .reg, .reg tbody, .reg tr, .reg th, .reg td { display: block; width: auto; }
      .reg tr { border-top: 1px solid var(--rule); padding: 18px 0 14px; }
      .reg th, .reg td { border-top: 0; padding: 0 0 8px; }
      .reg tr.fig-row { border-top: 0; padding-top: 0; }
      .reg tr.fig-row td:first-child, .reg td:empty { display: none; }
    }
  `]
})
export class AppsComponent {
  readonly lang = inject(TranslationService).currentLanguage;
  readonly lead = LEAD_APPS;
  readonly more = MORE_APPS;
  readonly others = OTHER_APPS;
  readonly otherStack = OTHER_STACK;
  readonly links = LINKS;

  num(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}

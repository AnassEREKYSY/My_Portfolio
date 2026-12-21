import { Component, inject } from '@angular/core';
import { TranslatePipe } from '../pipes/translate.pipe';
import { TranslationService } from '../services/translation.service';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <header class="wrap head">
      <a href="#top" class="name">Anass Erekysy</a>
      <nav [attr.aria-label]="'nav.main' | translate" class="nav">
        <a href="#applis">{{ 'nav.apps' | translate }}</a>
        <a href="#parcours">{{ 'nav.work' | translate }}</a>
        <a href="#offres">{{ 'nav.offers' | translate }}</a>
        <a href="#methode">{{ 'nav.method' | translate }}</a>
        <a href="#ecrire" class="write">{{ 'nav.write' | translate }}</a>
        <span class="tools meta">
          <button type="button" (click)="setLang('fr')" [class.on]="lang() === 'fr'" [attr.aria-pressed]="lang() === 'fr'" [attr.aria-label]="'nav.langFr' | translate">FR</button>
          <span aria-hidden="true">/</span>
          <button type="button" (click)="setLang('en')" [class.on]="lang() === 'en'" [attr.aria-pressed]="lang() === 'en'" [attr.aria-label]="'nav.langEn' | translate">EN</button>
          <button type="button" class="theme" (click)="theme.toggleTheme()"
            [attr.aria-label]="(theme.isDark ? 'nav.themeLight' : 'nav.themeDark') | translate">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
        </span>
      </nav>
    </header>
  `,
  styles: [`
    .head { display: flex; flex-wrap: wrap; gap: 14px 32px; align-items: baseline; justify-content: space-between; padding-top: 22px; padding-bottom: 22px; position: relative; }
    .head::after { content: ''; position: absolute; left: var(--gutter); right: var(--gutter); bottom: 0; border-bottom: 1px solid var(--ink); }
    .name { font-family: var(--display); font-size: 22px; font-weight: 500; }
    .nav { display: flex; flex-wrap: wrap; align-items: baseline; gap: 10px 26px; font-size: 15px; }
    .write { color: var(--red); font-weight: 600; }
    .tools { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; }
    .tools button { background: none; border: 0; padding: 4px 2px; font: inherit; letter-spacing: inherit; color: var(--graphite); cursor: pointer; }
    .tools button.on { color: var(--ink); font-weight: 600; }
    .tools .theme { margin-left: 10px; display: inline-flex; color: var(--ink); }
  `]
})
export class SiteHeaderComponent {
  private readonly i18n = inject(TranslationService);
  readonly theme = inject(ThemeService);
  readonly lang = this.i18n.currentLanguage;

  setLang(l: 'fr' | 'en'): void {
    this.i18n.setLanguage(l);
  }
}

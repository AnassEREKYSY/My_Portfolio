import { Component, effect, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { translations } from '../../translations';
import { SiteHeaderComponent } from '../../sections/site-header.component';
import { HeroComponent } from '../../sections/hero.component';
import { AppsComponent } from '../../sections/apps.component';
import { WorkComponent } from '../../sections/work.component';
import { OffersComponent } from '../../sections/offers.component';
import { ContactComponent } from '../../sections/contact.component';
import { FooterComponent } from '../../sections/footer.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [SiteHeaderComponent, HeroComponent, AppsComponent, WorkComponent, OffersComponent, ContactComponent, FooterComponent],
  template: `
    <app-site-header />
    <main id="main-content">
      <app-hero />
      <app-apps />
      <app-work />
      <app-offers />
      <app-contact />
    </main>
    <app-footer />
  `
})
export class HomePage {
  private readonly i18n = inject(TranslationService);

  constructor() {
    this.i18n.registerTranslations('en', translations.en);
    this.i18n.registerTranslations('fr', translations.fr);

    // Keep <html lang> and the tab title in step with the chosen language.
    effect(() => {
      const lang = this.i18n.currentLanguage();
      if (typeof document === 'undefined') return;
      document.documentElement.lang = lang;
      document.title = lang === 'fr'
        ? 'Anass Erekysy · Je reprends les applis web et je les termine'
        : 'Anass Erekysy · I take over web apps and finish them';
    });
  }
}

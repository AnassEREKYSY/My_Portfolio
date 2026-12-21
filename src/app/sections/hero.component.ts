import { Component, computed, inject } from '@angular/core';
import { TranslatePipe } from '../pipes/translate.pipe';
import { TranslationService } from '../services/translation.service';
import { BUILD_DATE } from '../build-info';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <section id="top" class="wrap hero">
      <div class="text">
        <p class="meta">{{ 'hero.meta' | translate }}</p>
        <h1>{{ 'hero.titleA' | translate }}<span class="mark">{{ 'hero.titleMark' | translate }}</span>.</h1>
        <p class="sub">{{ 'hero.sub' | translate }}</p>
        <div class="act">
          <a href="#ecrire" class="btn">{{ 'hero.cta' | translate }} <span aria-hidden="true">→</span></a>
          <span class="promise">{{ 'hero.promise' | translate }}</span>
        </div>
        <p class="meta proof">
          {{ 'hero.proofWork' | translate }} Auxia · RS2i · DIMO Software<br>
          {{ 'hero.proofLive' | translate }}
          <a href="https://plumb-peach.vercel.app/" target="_blank" rel="noopener">Plumb ↗</a> ·
          <a href="https://nomos.anasserekysy.com" target="_blank" rel="noopener">Nomos ↗</a> ·
          <a href="https://marketpulse.anasserekysy.com/" target="_blank" rel="noopener">MarketPulse ↗</a>
        </p>
      </div>
      <figure class="photo">
        <img src="assets/shots/portrait.webp" [alt]="'hero.photoAlt' | translate" width="640" height="800" fetchpriority="high">
        <figcaption class="caption">{{ 'hero.caption' | translate }}</figcaption>
      </figure>
    </section>
    <div class="colophon">
      <div class="wrap">
        <p class="meta">
          <span>{{ 'colophon.lastDeploy' | translate }} {{ date() }}</span>
          <span>{{ 'colophon.hosted' | translate }}</span>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .hero { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 64px; align-items: end; padding-top: clamp(56px, 8vw, 96px); padding-bottom: 72px; }
    .text { display: flex; flex-direction: column; gap: 28px; min-width: 0; }
    .meta { margin: 0; }
    h1 { font-size: var(--fs-display); line-height: .98; letter-spacing: -.02em; text-wrap: balance; }
    .mark { background: linear-gradient(transparent 82%, var(--red) 82%, var(--red) 90%, transparent 90%); }
    .sub { margin: 0; max-width: 56ch; color: var(--ink-2); font-size: 19px; }
    .act { display: flex; flex-wrap: wrap; gap: 14px 28px; align-items: center; }
    .promise { font-size: 15px; color: var(--graphite); }
    .proof { line-height: 2; }
    .proof a { color: var(--red); }
    .photo { margin: 0; justify-self: end; width: 100%; max-width: 300px; }
    .photo img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; border: 1px solid var(--ink); }
    .photo figcaption { margin-top: 10px; }
    .colophon { border-top: 1px solid var(--ink); border-bottom: 1px solid var(--rule); }
    .colophon p { margin: 0; padding-top: 12px; padding-bottom: 12px; display: flex; flex-wrap: wrap; gap: 8px 32px; }
    @media (max-width: 860px) {
      .hero { grid-template-columns: 1fr; gap: 40px; }
      .photo { justify-self: start; max-width: 220px; }
    }
  `]
})
export class HeroComponent {
  private readonly i18n = inject(TranslationService);

  readonly date = computed(() => {
    const [y, m, d] = BUILD_DATE.split('-');
    return this.i18n.currentLanguage() === 'fr' ? `${d}.${m}.${y}` : `${y}-${m}-${d}`;
  });
}

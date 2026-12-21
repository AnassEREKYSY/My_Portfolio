import { Component } from '@angular/core';
import { TranslatePipe } from '../pipes/translate.pipe';
import { LINKS } from '../data/registre';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslatePipe],
  template: `
    <footer>
      <div class="wrap inner">
        <div class="cols">
          <p><span class="meta h">{{ 'footer.uses' | translate }}</span>{{ 'footer.usesText' | translate }}</p>
          <p><span class="meta h">{{ 'footer.school' | translate }}</span>{{ 'footer.schoolText' | translate }}</p>
          <p>
            <span class="meta h">{{ 'footer.elsewhere' | translate }}</span>
            <a [href]="links.github" target="_blank" rel="noopener">GitHub</a> ·
            <a [href]="links.linkedin" target="_blank" rel="noopener">LinkedIn</a> ·
            <a [href]="links.malt" target="_blank" rel="noopener">Malt</a> ·
            <a [href]="'mailto:' + links.email">{{ links.email }}</a><br>
            {{ 'footer.languages' | translate }}
          </p>
        </div>
        <p class="meta end">{{ 'footer.built' | translate }} © {{ year }}</p>
      </div>
    </footer>
  `,
  styles: [`
    footer { background: #15171C; color: #ECE7DC; }
    .inner { padding-top: 56px; padding-bottom: 32px; display: flex; flex-direction: column; gap: 32px; }
    .cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; font-size: 15px; color: #BDB8AD; }
    .cols p { margin: 0; }
    .h { display: block; margin-bottom: 8px; color: #9A9890; }
    a { color: #ECE7DC; }
    a:hover { color: #E0644A; }
    .end { margin: 0; padding-top: 18px; border-top: 1px solid #3A3C42; color: #9A9890; }
    @media (max-width: 860px) { .cols { grid-template-columns: 1fr; } }
  `]
})
export class FooterComponent {
  readonly links = LINKS;
  readonly year = new Date().getFullYear();
}

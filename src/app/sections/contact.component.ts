import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '../pipes/translate.pipe';
import { ContactService } from '../services/contact.service';
import { isContactFormConfigured } from '../config/contact.config';
import { LINKS } from '../data/registre';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, TranslatePipe],
  template: `
    <section id="ecrire" class="wrap section last">
      <div class="grid">
        <div>
          <p class="meta section-num">§ 05</p>
          <h2 class="h2 title">{{ 'contact.title' | translate }}</h2>
          <p class="lead">{{ 'contact.lead' | translate }}</p>
          <p class="links">
            {{ 'contact.platforms' | translate }}
            <a class="red" [href]="links.malt" target="_blank" rel="noopener">Malt ↗</a> ·
            <a class="red" [href]="links.upwork" target="_blank" rel="noopener">Upwork ↗</a><br>
            <a [href]="links.malt" target="_blank" rel="noopener">{{ 'contact.malt' | translate }} ↗</a><br>
            <a [href]="links.linkedin" target="_blank" rel="noopener">{{ 'contact.buildInPublic' | translate }} ↗</a>
          </p>
        </div>

        @if (!enabled) {
          <p class="note">{{ 'contact.unavailable' | translate }}</p>
        } @else if (state() === 'success') {
          <p class="note ok" role="status">{{ 'contact.success' | translate }}</p>
        } @else {
          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <label>{{ 'contact.link' | translate }}
              <input type="url" formControlName="link" autocomplete="url">
            </label>
            <label>{{ 'contact.problem' | translate }}
              <textarea rows="5" formControlName="problem" [attr.aria-invalid]="bad('problem')" aria-describedby="err-problem"></textarea>
              @if (bad('problem')) { <span id="err-problem" class="err">{{ 'contact.errProblem' | translate }}</span> }
            </label>
            <div class="two">
              <label>{{ 'contact.deadline' | translate }}
                <input type="text" formControlName="deadline">
              </label>
              <label>{{ 'contact.email' | translate }}
                <input type="email" formControlName="email" autocomplete="email" [attr.aria-invalid]="bad('email')" aria-describedby="err-email">
                @if (bad('email')) { <span id="err-email" class="err">{{ 'contact.errEmail' | translate }}</span> }
              </label>
            </div>
            <input type="text" formControlName="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button type="submit" class="btn" [disabled]="state() === 'sending'">
              {{ (state() === 'sending' ? 'contact.sending' : 'contact.send') | translate }} <span aria-hidden="true">→</span>
            </button>
            @if (state() === 'error') { <p class="err" role="alert">{{ 'contact.error' | translate }}</p> }
          </form>
        }
      </div>
    </section>
  `,
  styles: [`
    .last { padding-bottom: clamp(80px, 10vw, 120px); }
    .grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 64px; border-top: 1px solid var(--ink); padding-top: 40px; }
    .title { margin-bottom: 20px; }
    .lead { margin: 0 0 28px; color: var(--ink-2); }
    .links { margin: 0; font-size: 15px; line-height: 2; }
    .red { color: var(--red); }
    form { display: flex; flex-direction: column; gap: 18px; }
    label { display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 500; }
    input, textarea { font: 400 16px/1.5 var(--sans); color: var(--ink); background: var(--paper-2); border: 1px solid var(--ink); border-radius: 2px; padding: 12px 14px; }
    input { min-height: 48px; padding-block: 0; }
    textarea { resize: vertical; }
    [aria-invalid="true"] { border-color: var(--red); }
    .two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    .btn { align-self: flex-start; }
    .err { color: var(--red); font-size: 14px; font-weight: 400; margin: 0; }
    .note { margin: 0; align-self: start; font-size: 18px; padding: 24px; border: 1px solid var(--rule); }
    .ok { border-color: var(--ink); }
    .hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
    @media (max-width: 860px) { .grid, .two { grid-template-columns: 1fr; gap: 32px; } .two { gap: 18px; } }
  `]
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contact = inject(ContactService);

  readonly links = LINKS;
  readonly enabled = isContactFormConfigured();
  readonly state = signal<SubmitState>('idle');

  readonly form = this.fb.nonNullable.group({
    link: [''],
    problem: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(3000)]],
    deadline: ['', [Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email]],
    botcheck: ['']
  });

  /** Where the visitor came from: ?ref=malt, ?ref=upwork, ?ref=linkedin… */
  private readonly ref = (() => {
    if (typeof window === 'undefined') return '';
    const r = new URLSearchParams(window.location.search).get('ref') ?? '';
    return r.replace(/[^a-z0-9_-]/gi, '').slice(0, 30);
  })();

  bad(name: 'problem' | 'email'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.dirty || c.touched);
  }

  submit(): void {
    if (this.state() === 'sending') return;
    const v = this.form.getRawValue();
    if (v.botcheck) { this.state.set('success'); return; }
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    this.state.set('sending');
    const message = [
      v.problem,
      '',
      `App / repo: ${v.link || '-'}`,
      `By when: ${v.deadline || '-'}`,
      `Source: ${this.ref || 'direct'}`
    ].join('\n');

    this.contact.send({
      email: v.email,
      subject: `Portfolio: ${v.problem.slice(0, 60)}`,
      message,
      botcheck: v.botcheck
    }).subscribe({
      next: () => { this.state.set('success'); this.form.reset(); },
      error: () => this.state.set('error')
    });
  }
}

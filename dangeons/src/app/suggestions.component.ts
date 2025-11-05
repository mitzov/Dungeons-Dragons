import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-suggestions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './suggestions.component.html',
  styleUrls: ['./suggestions.component.css']
})
export class SuggestionsComponent {
  form!: FormGroup;

  saved = false;
  savedId: string | null = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.email]],
      titolo: ['', Validators.required],
      categoria: ['suggerimento', Validators.required],
      dettagli: ['', [Validators.required, Validators.minLength(10)]],
      condividiBuild: [false],
      build: ['']
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.form.value,
      createdAt: new Date().toISOString()
    };

    // Simple local-save: store in localStorage under 'tomo_suggestions'
    const key = 'tomo_suggestions';
    const listJson = localStorage.getItem(key) || '[]';
    const list = JSON.parse(listJson);
    const id = `sugg_${Date.now()}`;
    list.push({ id, ...payload });
    localStorage.setItem(key, JSON.stringify(list));

    this.saved = true;
    this.savedId = id;
    this.form.reset({ categoria: 'suggerimento', condividiBuild: false });

    // hide message after a while
    setTimeout(() => (this.saved = false), 4000);
  }

  // small helper to prefill the form with a sample build (developer aid)
  fillSampleBuild() {
    const sample = `Classe: Guerriero (Lvl 5)\nRazza: Umano\nFor: 18, Des: 12, Cos: 14, Int: 10, Sag: 11, Car: 13\nEquip: Spada lunga + Scudo, Armatura a piastre`;
    this.form.patchValue({ condividiBuild: true, build: sample });
  }
}

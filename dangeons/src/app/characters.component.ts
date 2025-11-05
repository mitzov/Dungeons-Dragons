import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './characters.component.html',
  styleUrls: ['./characters.component.css']
})
export class CharactersComponent {
  form!: FormGroup;

  list: any[] = [];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      classe: ['', Validators.required],
      razza: ['', Validators.required],
      level: [1, [Validators.required, Validators.min(1)]]
    });

    const raw = localStorage.getItem('tomo_characters') || '[]';
    this.list = JSON.parse(raw);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = { id: `char_${Date.now()}`, ...this.form.value };
    this.list.push(payload);
    localStorage.setItem('tomo_characters', JSON.stringify(this.list));
    this.form.reset({ level: 1 });
  }
}

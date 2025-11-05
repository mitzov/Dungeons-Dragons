import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  form!: FormGroup;

  saved = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.email]],
      message: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = { id: `contact_${Date.now()}`, ...this.form.value, createdAt: new Date().toISOString() };
    const raw = localStorage.getItem('tomo_contacts') || '[]';
    const list = JSON.parse(raw);
    list.push(payload);
    localStorage.setItem('tomo_contacts', JSON.stringify(list));
    this.saved = true;
    this.form.reset();
    setTimeout(() => (this.saved = false), 3000);
  }
}

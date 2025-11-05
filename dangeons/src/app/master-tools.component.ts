import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-master-tools',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './master-tools.component.html',
  styleUrls: ['./master-tools.component.css']
})
export class MasterToolsComponent {
  generated = '';
  lastRoll = '';

  first = ['Al', 'Bel', 'Cor', 'Dor', 'El', 'Fa', 'Gil', 'Hal'];
  second = ['dor', 'mir', 'thas', 'gorn', 'vorn', 'ius', 'ien', 'drin'];

  genName() {
    const a = this.first[Math.floor(Math.random() * this.first.length)];
    const b = this.second[Math.floor(Math.random() * this.second.length)];
    this.generated = a + b;
  }

  roll(d: number) {
    const v = 1 + Math.floor(Math.random() * d);
    this.lastRoll = `d${d}: ${v}`;
  }
}

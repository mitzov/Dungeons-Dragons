import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Monster = { id: string; name: string; level: number; type: string; description: string; image?: string };

@Component({
  selector: 'app-bestiary',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bestiary.component.html',
  styleUrls: ['./bestiary.component.css']
})
export class BestiaryComponent {
  filter = '';
  monsters: Monster[] = [
    { id: 'm1', name: 'Goblin', level: 1, type: 'Humanoid', description: 'Piccolo e astuto.' },
    { id: 'm2', name: 'Orco', level: 3, type: 'Humanoid', description: 'Feroce e forte.' },
    { id: 'm3', name: 'Drago Rosso', level: 20, type: 'Dragon', description: 'Terribile drago sputafuoco.' }
  ];
  expanded = new Set<string>();

  toggle(id: string) {
    if (this.expanded.has(id)) this.expanded.delete(id);
    else this.expanded.add(id);
  }

  get filtered() {
    const q = this.filter.trim().toLowerCase();
    if (!q) return this.monsters;
    return this.monsters.filter(m => m.name.toLowerCase().includes(q) || m.type.toLowerCase().includes(q) || String(m.level) === q);
  }
}

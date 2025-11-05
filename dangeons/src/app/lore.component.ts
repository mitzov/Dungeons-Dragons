import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lore',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lore.component.html',
  styleUrls: ['./lore.component.css']
})
export class LoreComponent {
  articles = [
    { id: 'a1', title: 'Storia dell’Impero', summary: 'Breve riassunto della storia.' },
    { id: 'a2', title: 'Le Regole Base', summary: 'Introduzione alle regole principali.' }
  ];
}

import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', loadComponent: () => import('./home.component').then(m => m.HomeComponent) },
	{ path: 'bestiario', loadComponent: () => import('./bestiary.component').then(m => m.BestiaryComponent) },
	{ path: 'schede', loadComponent: () => import('./characters.component').then(m => m.CharactersComponent) },
	{ path: 'master-tools', loadComponent: () => import('./master-tools.component').then(m => m.MasterToolsComponent) },
	{ path: 'lore', loadComponent: () => import('./lore.component').then(m => m.LoreComponent) },
	{ path: 'contatti', loadComponent: () => import('./contact.component').then(m => m.ContactComponent) },
	{ path: 'suggerimenti', loadComponent: () => import('./suggestions.component').then(m => m.SuggestionsComponent) },
	// fallback
	{ path: '**', redirectTo: '' }
];

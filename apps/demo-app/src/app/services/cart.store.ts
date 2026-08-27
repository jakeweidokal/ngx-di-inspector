import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartStore {
  readonly items = signal<string[]>(['TypeScript Handbook', 'Angular 19 Deep Dive']);
  readonly count = computed(() => this.items().length);

  addItem(name: string): void {
    this.items.update(list => [...list, name]);
  }

  clear(): void {
    this.items.set([]);
  }
}

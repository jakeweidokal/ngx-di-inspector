import { Injectable, signal } from '@angular/core';

/**
 * Global Logger service that supports intentional contextual shadowing per feature.
 */
@Injectable({
  providedIn: 'root',
})
export class LoggerService {
  readonly prefix = signal<string>('[GlobalApp]');
  readonly logs = signal<string[]>([]);

  log(message: string): void {
    const entry = `${this.prefix()} ${new Date().toLocaleTimeString()} - ${message}`;
    this.logs.update(l => [entry, ...l.slice(0, 19)]);
    console.log(entry);
  }

  setPrefix(newPrefix: string): void {
    this.prefix.set(newPrefix);
  }
}

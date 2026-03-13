import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface UsernameCheckResult {
  username: string;
  available: boolean;
}

// Simulated taken usernames (acts as "database")
const TAKEN_USERNAMES = ['admin', 'root', 'john_doe', 'superuser', 'test', 'angular'];

@Injectable({ providedIn: 'root' })
export class UsernameCheckService {
  /**
   * Simulates an HTTP call to check username availability.
   * - Randomly simulates a network error ~10% of the time.
   * - Adds realistic latency (400–800ms).
   */
  checkAvailability(username: string): Observable<UsernameCheckResult> {
    // Simulate random network error
    if (Math.random() < 0.1) {
      return throwError(() => new Error('Network timeout. Please try again.')).pipe(delay(600));
    }

    const available = !TAKEN_USERNAMES.includes(username.toLowerCase().trim());

    return of({ username, available }).pipe(
      delay(400 + Math.random() * 400), // 400–800ms simulated latency
    );
  }
}

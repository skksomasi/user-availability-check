import { inject } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { UsernameCheckService } from '../../core/services/username-check.service';

/**
 * Reusable async validator factory.
 * Can be attached to any AbstractControl across the application.
 * Returns null if available, or a ValidationErrors object if taken/errored.
 */
export function usernameAvailabilityValidator(): AsyncValidatorFn {
  const service = inject(UsernameCheckService);

  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value || control.value.trim().length < 3) {
      return of(null);
    }

    return service.checkAvailability(control.value).pipe(
      map((result) => (result.available ? null : { usernameTaken: true })),
      catchError((err: Error) => of({ networkError: err.message })),
    );
  };
}

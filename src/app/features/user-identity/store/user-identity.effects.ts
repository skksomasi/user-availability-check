import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { UserIdentityActions } from './user-identity.actions';
import { UsernameCheckService } from '../../../core/services/username-check.service';

@Injectable()
export class UserIdentityEffects {
  private actions$ = inject(Actions);
  private usernameCheckService = inject(UsernameCheckService);

  checkUsername$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserIdentityActions.checkUsername),
      // switchMap cancels any in-flight request when a new one arrives
      switchMap(({ username }) =>
        this.usernameCheckService.checkAvailability(username).pipe(
          map((result) =>
            UserIdentityActions.checkUsernameSuccess({
              username: result.username,
              available: result.available,
            }),
          ),
          catchError((err: Error) =>
            of(UserIdentityActions.checkUsernameFailure({ error: err.message })),
          ),
        ),
      ),
    ),
  );

  saveUser$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(UserIdentityActions.saveUser),
        map(({ username }) => {
          const payload = { username, savedAt: new Date().toISOString() };
          console.log('[UserIdentity] Save payload:', JSON.stringify(payload, null, 2));
        }),
      ),
    { dispatch: false },
  );
}

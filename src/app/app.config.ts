import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { userIdentityReducer } from './features/user-identity/store/user-identity.reducer';
import { UserIdentityEffects } from './features/user-identity/store/user-identity.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({
      userIdentity: userIdentityReducer,
    }),
    provideEffects([UserIdentityEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: false }),
  ],
};

import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const UserIdentityActions = createActionGroup({
  source: 'UserIdentity',
  events: {
    'Check Username': props<{ username: string }>(),
    'Check Username Success': props<{ username: string; available: boolean }>(),
    'Check Username Failure': props<{ error: string }>(),
    'Save User': props<{ username: string }>(),
    Reset: emptyProps(),
  },
});

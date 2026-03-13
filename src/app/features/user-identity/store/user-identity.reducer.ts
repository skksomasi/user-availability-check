import { createReducer, on } from '@ngrx/store';
import { UserIdentityActions } from './user-identity.actions';

export type CheckStatus = 'idle' | 'checking' | 'available' | 'taken' | 'error';

export interface UserIdentityState {
  status: CheckStatus;
  checkedUsername: string | null;
  errorMessage: string | null;
}

const initialState: UserIdentityState = {
  status: 'idle',
  checkedUsername: null,
  errorMessage: null,
};

export const userIdentityReducer = createReducer(
  initialState,
  on(UserIdentityActions.checkUsername, (state) => ({
    ...state,
    status: 'checking' as CheckStatus,
    errorMessage: null,
  })),
  on(UserIdentityActions.checkUsernameSuccess, (state, { username, available }) => ({
    ...state,
    status: (available ? 'available' : 'taken') as CheckStatus,
    checkedUsername: username,
    errorMessage: null,
  })),
  on(UserIdentityActions.checkUsernameFailure, (state, { error }) => ({
    ...state,
    status: 'error' as CheckStatus,
    errorMessage: error,
  })),
  on(UserIdentityActions.reset, () => initialState),
);

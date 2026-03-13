import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserIdentityState } from './user-identity.reducer';

export const selectUserIdentityState = createFeatureSelector<UserIdentityState>('userIdentity');

export const selectCheckStatus = createSelector(selectUserIdentityState, (s) => s.status);

export const selectErrorMessage = createSelector(selectUserIdentityState, (s) => s.errorMessage);

export const selectCheckedUsername = createSelector(
  selectUserIdentityState,
  (s) => s.checkedUsername,
);

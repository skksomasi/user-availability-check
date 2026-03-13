import { Component, inject, OnInit, signal, DestroyRef } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { UserIdentityActions } from './store/user-identity.actions';
import { selectCheckStatus, selectErrorMessage } from './store/user-identity.selectors';
import { usernameAvailabilityValidator } from '../../shared/validators/username-async.validator';

@Component({
  selector: 'app-user-identity',
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './user-identity.component.html',
  styleUrl: './user-identity.component.scss',
})
export class UserIdentityComponent implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(Store);
  private destroyRef = inject(DestroyRef);

  status$ = this.store.select(selectCheckStatus);
  errorMessage$ = this.store.select(selectErrorMessage);

  // Local UI signals
  submitted = signal(false);
  saveSuccess = signal(false);
  usernameFocused = signal(false);

  takenExamples = ['admin', 'root', 'test', 'angular'];

  form = this.fb.group({
    username: [
      '',
      [Validators.required, Validators.minLength(3), Validators.pattern(/^\w+$/)],
      [usernameAvailabilityValidator()],
    ],
  });

  ngOnInit(): void {
    const usernameCtrl = this.form.get('username')!;

    // RxJS: debounce → distinct → dispatch NgRx action
    usernameCtrl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        filter((val) => !!val && val.trim().length >= 3),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((username) => {
        this.store.dispatch(UserIdentityActions.checkUsername({ username: username! }));
      });

    // Reset store when field is cleared
    usernameCtrl.valueChanges
      .pipe(
        filter((val) => !val || val.trim().length < 3),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.store.dispatch(UserIdentityActions.reset()));
  }

  fillUsername(name: string): void {
    this.form.get('username')!.setValue(name);
    this.form.get('username')!.markAsTouched();
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.form.invalid) return;

    const { username } = this.form.getRawValue();
    this.store.dispatch(UserIdentityActions.saveUser({ username: username! }));

    this.saveSuccess.set(true);
    setTimeout(() => {
      this.saveSuccess.set(false);
      this.submitted.set(false);
      this.form.reset();
      this.store.dispatch(UserIdentityActions.reset());
    }, 3500);
  }
}

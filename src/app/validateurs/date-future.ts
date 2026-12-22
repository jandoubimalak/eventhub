import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    return new Date(control.value) > new Date() ? null : { dateFuture: true };
  };
}
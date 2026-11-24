import { AbstractControl, ValidationErrors, Validators } from '@angular/forms';

/** Same behaviour as `ngx-custom-validators/src/app/number/validator` (package is not compatible with Angular >= 16). */
export const number = (control: AbstractControl): ValidationErrors | null => {
  const required = Validators.required(control);
  if (required !== null && required !== undefined) { return null; }
  const v = control.value;
  return /^(?:-?\d+|-?\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/.test(v) ? null : { number: true };
};

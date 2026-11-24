/** Type-only replacement for the legacy `ng-select` v1 package's `IOption` (the app uses `@ng-select/ng-select` for the component). */
export interface IOption {
  label: string;
  value: string;
  disabled?: boolean;
}

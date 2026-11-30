import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

interface FieldGroupProps {
  title: string;
  /** A short note after the title, e.g. "auto-generated". */
  hint?: string;
  children: ReactNode;
}

/** A titled white card of fields, in the iOS grouped-settings style. */
export function FieldGroup({ title, hint, children }: FieldGroupProps) {
  return (
    <fieldset className="group">
      <legend className="group-title">
        {title}
        {hint && <span className="group-hint"> · {hint}</span>}
      </legend>
      <div className="card">{children}</div>
    </fieldset>
  );
}

type TextFieldProps = {
  label: string;
  /** Shown after the label in lighter text, e.g. "optional". */
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  /** Shows the typed text in capitals (the stored value keeps what was typed). */
  uppercase?: boolean;
  /** Content beside the input, e.g. a "Now" button. */
  trailing?: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'className' | 'id'>;

/** A labelled text, number or date input. */
export function TextField({
  label,
  hint,
  value,
  onChange,
  uppercase,
  trailing,
  ...inputProps
}: TextFieldProps) {
  const id = useId();
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {hint && <span className="field-hint"> ({hint})</span>}
      </label>
      <div className="field-row">
        <input
          id={id}
          className={uppercase ? 'input input-uppercase' : 'input'}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          {...inputProps}
        />
        {trailing}
      </div>
    </div>
  );
}

interface SelectFieldProps<T extends string> {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
  disabled?: boolean;
  /** Display text per option; defaults to the value itself. */
  optionLabels?: Partial<Record<T, string>>;
}

/** A labelled dropdown over a fixed list of values. */
export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled,
  optionLabels,
}: SelectFieldProps<T>) {
  const id = useId();
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="input select"
        value={value}
        disabled={disabled}
        onChange={(event) => {
          const picked = options.find((option) => option === event.target.value);
          if (picked) onChange(picked);
        }}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {optionLabels?.[option] ?? option}
          </option>
        ))}
      </select>
    </div>
  );
}

interface ToggleFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** A labelled on/off switch. */
export function ToggleField({ label, checked, onChange }: ToggleFieldProps) {
  return (
    <label className="toggle">
      <span>{label}</span>
      <span className="switch">
        <input
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="switch-track" aria-hidden="true" />
      </span>
    </label>
  );
}

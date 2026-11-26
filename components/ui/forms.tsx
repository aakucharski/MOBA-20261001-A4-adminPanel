"use client";

import {
  useState,
  type ComponentProps,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

import { Icon, type IconName } from "./icon";

type FieldProps = {
  children: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  htmlFor: string;
  label: ReactNode;
  optional?: boolean;
  required?: boolean;
};

export function Field({
  children,
  error,
  hint,
  htmlFor,
  label,
  optional = false,
  required = false,
}: FieldProps) {
  return (
    <div className="ac-field" data-invalid={Boolean(error) || undefined}>
      <label htmlFor={htmlFor}>
        <span>{label}</span>
        {required ? <span className="ac-required" aria-hidden="true">*</span> : null}
        {optional ? <span className="ac-optional">Optional</span> : null}
      </label>
      {children}
      {hint ? <p className="ac-field-hint">{hint}</p> : null}
      {error ? <p className="ac-field-error" role="alert">{error}</p> : null}
    </div>
  );
}

type InputProps = ComponentProps<"input"> & {
  leading?: ReactNode;
  trailing?: ReactNode;
};

export function Input({ leading, trailing, ...props }: InputProps) {
  if (!leading && !trailing) return <input {...props} className="ac-input" />;

  return (
    <span className="ac-input-group">
      {leading ? <span className="ac-input-adornment">{leading}</span> : null}
      <input {...props} className="ac-input" />
    </span>
  );
}

export function SearchInput(props: Omit<InputProps, "leading">) {
  return <Input {...props} leading={<Icon name="search" size={17} />} type="search" />;
}

export function Select({ children, ...props }: ComponentProps<"select">) {
  return (
    <span className="ac-select-wrap">
      <select {...props} className="ac-select">{children}</select>
      <Icon name="chevron-down" size={16} />
    </span>
  );
}

export function Textarea(props: ComponentProps<"textarea">) {
  return <textarea {...props} className="ac-textarea" />;
}

export function FileInput(props: Omit<ComponentProps<"input">, "type">) {
  return <input {...props} className="ac-file-input" type="file" />;
}

type ChoiceProps = InputHTMLAttributes<HTMLInputElement> & {
  description?: ReactNode;
  label: ReactNode;
};

export function Checkbox({ description, label, ...props }: ChoiceProps) {
  return (
    <label className="ac-choice">
      <input {...props} className="ac-choice-input" type="checkbox" />
      <span className="ac-choice-box"><Icon name="check" size={13} /></span>
      <span className="ac-choice-copy">
        <strong>{label}</strong>
        {description ? <small>{description}</small> : null}
      </span>
    </label>
  );
}

export function Radio({ description, label, ...props }: ChoiceProps) {
  return (
    <label className="ac-choice">
      <input {...props} className="ac-choice-input" type="radio" />
      <span className="ac-radio-box"><span /></span>
      <span className="ac-choice-copy">
        <strong>{label}</strong>
        {description ? <small>{description}</small> : null}
      </span>
    </label>
  );
}

type SwitchProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  label: ReactNode;
  description?: ReactNode;
  onChange?: (checked: boolean) => void;
};

export function Switch({
  checked,
  defaultChecked = false,
  description,
  disabled,
  label,
  onChange,
}: SwitchProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isChecked = checked ?? internalChecked;

  return (
    <label className="ac-switch">
      <input
        checked={isChecked}
        className="ac-switch-input"
        disabled={disabled}
        onChange={(event) => {
          if (checked === undefined) setInternalChecked(event.target.checked);
          onChange?.(event.target.checked);
        }}
        role="switch"
        type="checkbox"
      />
      <span className="ac-switch-track"><span /></span>
      <span className="ac-choice-copy">
        <strong>{label}</strong>
        {description ? <small>{description}</small> : null}
      </span>
    </label>
  );
}

export function SegmentedControl({
  defaultValue,
  label,
  onChange,
  options,
  value,
}: {
  defaultValue?: string;
  label: string;
  onChange?: (value: string) => void;
  options: { icon?: IconName; label: string; value: string }[];
  value?: string;
}) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? options[0]?.value ?? "");
  const selected = value ?? internalValue;

  return (
    <div aria-label={label} className="ac-segmented" role="group">
      {options.map((option) => (
        <button
          aria-pressed={selected === option.value}
          className="ac-segmented-option"
          key={option.value}
          onClick={() => {
            if (value === undefined) setInternalValue(option.value);
            onChange?.(option.value);
          }}
          type="button"
        >
          {option.icon ? <Icon name={option.icon} size={15} /> : null}
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Range(props: Omit<ComponentProps<"input">, "type">) {
  return <input {...props} className="ac-range" type="range" />;
}

export function FormGrid({ children }: { children: ReactNode }) {
  return <div className="ac-form-grid">{children}</div>;
}

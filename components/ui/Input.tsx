import { type ComponentProps } from "react";

type InputProps = {
  label: string;
  hint?: string;
  error?: string;
} & Omit<ComponentProps<"input">, "className">;

export function Input({ label, hint, error, id, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={inputId}
        className={[
          "w-full rounded-[2px] bg-void px-3.5 py-2.5 text-sm text-ink",
          "border placeholder:text-muted/70",
          "transition-colors duration-150",
          "focus:outline-none focus:ring-2 focus:ring-signal/65 focus:border-signal",
          error ? "border-alert" : "border-line",
        ].join(" ")}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        {...props}
      />
      {hint && !error ? (
        <p id={`${inputId}-hint`} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${inputId}-error`} className="text-xs text-alert" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

import { useId } from "react";

// Label + input + error message. Pass "options" for a dropdown
// or multiline for a textarea. Other props go to the control itself.
export default function FormField({ label, error, options, multiline = false, className = "", ...rest }) {
  const id = useId();
  const controlProps = {
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
    ...rest,
  };

  let control = <input className="form-control" {...controlProps} />;
  if (multiline) control = <textarea rows={5} className="form-control" {...controlProps} />;
  if (options) {
    control = (
      <select className="form-control" {...controlProps}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    );
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium">
        {label} {rest.required && <span className="text-error">*</span>}
      </label>
      {control}
      {error && <p id={`${id}-error`} className="mt-1 text-xs text-error">{error}</p>}
    </div>
  );
}

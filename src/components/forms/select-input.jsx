export default function SelectInput({ label, placeholder, options, isRequired = true, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">
        {label}
        {isRequired && <span className="text-danger"> *</span>}
      </span>
      <select
        required={isRequired}
        className="h-9.5 w-full rounded-xl border border-field-border bg-surface px-3 text-sm shadow-xs outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        {...props}
        defaultValue={props.defaultValue ?? ""}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

import styles from "./Field.module.css";

type Props = {
  name: string;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "select" | "area";
  options?: { value: string; label: string }[];
  defaultValue?: string;
  autoComplete?: string;
  required?: boolean;
  error?: string;
  className?: string;
};

export function Field({ name, label, type = "text", options, error, className = "", placeholder, ...rest }: Props) {
  const errorId = `${name}-error`;
  const control = {
    ...rest,
    id: name,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };
  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={name} className="label">
        {label}
      </label>
      {type === "select" ? (
        <select {...control} className={styles.select} defaultValue={rest.defaultValue ?? ""}>
          {placeholder && <option value="">{placeholder}</option>}
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : type === "area" ? (
        <textarea {...control} placeholder={placeholder} />
      ) : (
        <input {...control} type={type} placeholder={placeholder} />
      )}
      {error && (
        <p id={errorId} className={`small ${styles.error}`}>
          {error}
        </p>
      )}
    </div>
  );
}

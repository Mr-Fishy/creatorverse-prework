
interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

export function FormInput({
  label,
  name,
  ...props
}: FormInputProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        {...props}
      />
    </div>
  )
}

interface FormTextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  name: string;
}

export function FormTextArea({
  label,
  name,
  ...props
}: FormTextAreaProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <textarea
        id={name}
        name={name}
        rows={4}
        {...props}
      />
    </div>
  )
}

interface FormButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
}

export function FormButton({
  children,
  variant = "primary",
  ...props
}: FormButtonProps) {
  return (
    <button
      {...props}
    >
      {children}
    </button>
  )
}

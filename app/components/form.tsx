import { Button } from "./button";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

export function FormInput({
  label,
  name,
  className = "",
  ...props
}: FormInputProps) {
  return (
    <div className={`flex flex-col w-full ${className}`}>
      <label
        htmlFor={name}
        className="block text-sm font-bold text-text-800 mb-1.5"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        className="w-full px-4 py-2.5 rounded-lg border border-background-300 bg-background-50 text-text-900 placeholder:text-text-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 shadow-sm"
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
  className = "",
  ...props
}: FormTextAreaProps) {
  return (
    <div className={`flex flex-col w-full ${className}`}>
      <label
        htmlFor={name}
        className="block text-sm font-bold text-text-800 mb-1.5"
      >
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={4}
        className="w-full px-4 py-2.5 rounded-lg border border-background-300 bg-background-50 text-text-900 placeholder:text-text-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200 shadow-sm resize-y"
        {...props}
      />
    </div>
  )
}

interface FormButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "danger";
}

export function FormButton({
  children,
  variant = "primary",
  ...props
}: FormButtonProps) {
  return (
    <Button
      className="disabled:opacity-50 disabled:active:scale-none disabled:cursor-default"
      {...props}
    >
      {children}
    </Button>
  )
}

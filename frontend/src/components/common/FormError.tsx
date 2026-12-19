interface FormErrorProps {
  message?: string;
}

export const FormError = ({ message }: FormErrorProps) =>
  message ? <p className="text-xs text-red-600">{message}</p> : null;

interface FormErrorProps {
  id?: string;
  message?: string;
}

export const FormError = ({ id, message }: FormErrorProps) =>
  message ? (
    <p id={id} role="alert" className="text-xs text-danger">
      {message}
    </p>
  ) : null;

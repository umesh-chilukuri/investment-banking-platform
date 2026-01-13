interface ErrorAlertProps {
  message: string;
}

const ErrorAlert = ({ message }: ErrorAlertProps) => {
  if (!message) return null;

  return (
    <div
      className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-3"
      role="alert"
    >
      {message}
    </div>
  );
};

export default ErrorAlert;

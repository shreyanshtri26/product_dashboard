interface ErrorMessageProps {
    message: string
  }
  
  const ErrorMessage = ({ message }: ErrorMessageProps) => {
    return (
      <div className="text-red-500 p-4 border border-red-500 rounded">
        Error: {message}
      </div>
    )
  }
  
  export default ErrorMessage
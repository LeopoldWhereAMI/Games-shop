export const FieldError = ({ message }: { message?: string }) => {
  return (
    <div className="xs:mt-1 mt-0 ml-1 h-5">
      {message && (
        <span className="animate-in fade-in text-xs font-bold text-red-300 duration-200">
          {message}
        </span>
      )}
    </div>
  );
};

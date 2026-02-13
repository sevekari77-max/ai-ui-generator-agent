type InputProps = {
  placeholder?: string;
};

export function Input({ placeholder }: InputProps) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="border px-3 py-2 rounded w-full"
    />
  );
}

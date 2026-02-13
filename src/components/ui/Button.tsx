type ButtonProps = {
  label: string;
  variant?: "primary" | "secondary";
};

export function Button({ label, variant = "primary" }: ButtonProps) {
  const base = "px-4 py-2 rounded font-medium transition";

  const variants = {
    primary: "bg-black text-white",
    secondary: "bg-gray-200 text-black"
  };

  return (
    <button className={`${base} ${variants[variant]}`}>
      {label}
    </button>
  );
}

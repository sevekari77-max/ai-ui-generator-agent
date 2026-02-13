type NavbarProps = {
  title: string;
};

export function Navbar({ title }: NavbarProps) {
  return (
    <nav className="bg-black text-white px-4 py-3">
      <span className="font-semibold">{title}</span>
    </nav>
  );
}

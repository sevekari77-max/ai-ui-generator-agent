type SidebarProps = {
  items: string[];
};

export function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="w-48 bg-gray-100 p-4">
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}

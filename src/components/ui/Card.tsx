type CardProps = {
  title: string;
  content: string;
};

export function Card({ title, content }: CardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p>{content}</p>
    </div>
  );
}

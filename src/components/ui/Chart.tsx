type ChartProps = {
  title: string;
};

export function Chart({ title }: ChartProps) {
  return (
    <div className="border rounded p-4 bg-gray-50">
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="h-32 bg-gray-300 rounded" />
    </div>
  );
}

type TableProps = {
  headers: string[];
  rows: string[][];
};

export function Table({ headers, rows }: TableProps) {
  return (
    <table className="w-full border-collapse border">
      <thead>
        <tr>
          {headers.map((header, idx) => (
            <th key={idx} className="border px-2 py-1">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rIdx) => (
          <tr key={rIdx}>
            {row.map((cell, cIdx) => (
              <td key={cIdx} className="border px-2 py-1">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// The same numbers as the chart, for screen readers and exact values.
export default function ChartTable({ label, headers, rows }) {
  return (
    <details className="mt-4 text-sm">
      <summary className="cursor-pointer text-muted hover:text-accent">Show as table</summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left">
          <caption className="sr-only">{label}</caption>
          <thead className="text-muted">
            <tr>
              {headers.map((header) => (
                <th key={header} scope="col" className="py-1.5 pr-4 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map(([name, ...values]) => (
              <tr key={name} className="border-t border-separator">
                <th scope="row" className="py-1.5 pr-4 font-normal">
                  {name}
                </th>
                {values.map((value, index) => (
                  <td key={headers[index + 1]} className="py-1.5 pr-4">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

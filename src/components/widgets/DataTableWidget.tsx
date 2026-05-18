import { memo } from "react";
import type { TableWidgetConfig } from "../../types/analytics";
import { WidgetShell } from "./WidgetShell";

interface DataTableWidgetProps {
  config: TableWidgetConfig;
}

export const DataTableWidget = memo(function DataTableWidget({
  config,
}: DataTableWidgetProps) {
  return (
    <WidgetShell title={config.title}>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {config.columns.map((column) => (
                <th key={column.key} scope="col">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {config.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {config.columns.map((column) => (
                  <td key={column.key}>{row[column.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </WidgetShell>
  );
});

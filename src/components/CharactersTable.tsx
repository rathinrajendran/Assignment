import React from "react";
import {
  createColumnHelper,
  getCoreRowModel,
  useReactTable,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import type { Character } from "../types/rick";
import { Link } from "@tanstack/react-router";

type Props = {
  data: Character[];
};

const columnHelper = createColumnHelper<Character>();

const columns: ColumnDef<Character, any>[] = [
  columnHelper.accessor("image", {
    header: "Avatar",
    cell: info => <img src={info.getValue()} alt={info.row.original.name} className="w-12 h-12 rounded" />
  }),
  columnHelper.accessor("name", {
    header: "Name",
    cell: info => info.getValue()
  }),
  columnHelper.accessor("species", {
    header: "Species",
  }),
  columnHelper.accessor("status", {
    header: "Status",
  }),
  {
    id: "actions",
    header: "Actions",
cell: ({ row }: any) => {
  const id = row.original.id;
  return (
    <Link
      to="/character/$characterId"
      params={{ characterId: String(id) }}
    >
      View
    </Link>
  );
}
  }
];

export default function CharactersTable({ data }: Props) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-auto">
      <table className="min-w-full">
        <thead>
          {table.getHeaderGroups().map(hg => (
            <tr key={hg.id}>
              {hg.headers.map(h => (
                <th key={h.id} className="text-left p-2">
                  {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="border-t">
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="p-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
